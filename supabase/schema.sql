-- =========================================
-- Khaa Kos · skema awal (Tahap 2)
-- =========================================

-- 1. KOS
create table public.kos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 80),
  alamat text check (char_length(alamat) <= 200),
  tgl_jatuh_tempo smallint check (tgl_jatuh_tempo between 1 and 28),
  created_at timestamptz not null default now(),
  unique (id, owner_id)
);
comment on column public.kos.tgl_jatuh_tempo is
  'Bawaan untuk penghuni baru. Kosong = ikuti tanggal masuk penghuni.';

-- 2. KAMAR (status terisi/kosong dihitung dari penghuni aktif)
create table public.kamar (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kos_id uuid not null,
  nomor text not null check (char_length(nomor) between 1 and 20),
  harga integer not null check (harga between 0 and 100000000),
  created_at timestamptz not null default now(),
  unique (kos_id, nomor),
  unique (id, owner_id),
  foreign key (kos_id, owner_id) references public.kos (id, owner_id) on delete cascade
);

-- 3. PENGHUNI (tanggal_keluar kosong = masih tinggal)
create table public.penghuni (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kamar_id uuid not null,
  nama text not null check (char_length(nama) between 1 and 80),
  no_wa text check (no_wa ~ '^[0-9+]{8,16}$'),
  tanggal_masuk date not null,
  tgl_jatuh_tempo smallint not null check (tgl_jatuh_tempo between 1 and 31),
  tanggal_keluar date check (tanggal_keluar is null or tanggal_keluar >= tanggal_masuk),
  created_at timestamptz not null default now(),
  unique (id, owner_id),
  foreign key (kamar_id, owner_id) references public.kamar (id, owner_id)
);

-- Satu kamar hanya boleh punya satu penghuni aktif
create unique index penghuni_satu_aktif_per_kamar
  on public.penghuni (kamar_id) where tanggal_keluar is null;

-- 4. TAGIHAN (satu baris per penghuni per bulan)
create table public.tagihan (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  penghuni_id uuid not null,
  periode date not null check (extract(day from periode) = 1),
  jumlah integer not null check (jumlah between 0 and 100000000),
  jatuh_tempo date not null,
  dibayar_pada date,
  metode text check (metode in ('tunai', 'transfer')),
  created_at timestamptz not null default now(),
  unique (penghuni_id, periode),
  foreign key (penghuni_id, owner_id) references public.penghuni (id, owner_id) on delete cascade,
  check ((dibayar_pada is null) = (metode is null))
);

-- 5. INDEX
create index kos_owner_idx on public.kos (owner_id);
create index kamar_owner_idx on public.kamar (owner_id);
create index penghuni_owner_idx on public.penghuni (owner_id);
create index penghuni_kamar_idx on public.penghuni (kamar_id);
create index tagihan_owner_periode_idx on public.tagihan (owner_id, periode);

-- 6. HAK AKSES: hanya pemilik yang login, anon tidak sama sekali
revoke all on table public.kos, public.kamar, public.penghuni, public.tagihan from anon;
grant select, insert, update, delete
  on table public.kos, public.kamar, public.penghuni, public.tagihan to authenticated;

alter table public.kos      enable row level security;
alter table public.kamar    enable row level security;
alter table public.penghuni enable row level security;
alter table public.tagihan  enable row level security;

create policy "pemilik kelola kos" on public.kos
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "pemilik kelola kamar" on public.kamar
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "pemilik kelola penghuni" on public.penghuni
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "pemilik kelola tagihan" on public.tagihan
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

-- 7. BUAT TAGIHAN BULANAN (aman dipanggil berkali-kali)
create or replace function public.siapkan_tagihan(p_periode date)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_awal  date := date_trunc('month', p_periode)::date;
  v_akhir date := (date_trunc('month', p_periode) + interval '1 month - 1 day')::date;
  v_jumlah integer;
begin
  insert into public.tagihan (owner_id, penghuni_id, periode, jumlah, jatuh_tempo)
  select
    p.owner_id,
    p.id,
    v_awal,
    k.harga,
    greatest(
      make_date(
        extract(year from v_awal)::int,
        extract(month from v_awal)::int,
        least(p.tgl_jatuh_tempo, extract(day from v_akhir)::int)
      ),
      p.tanggal_masuk
    )
  from public.penghuni p
  join public.kamar k on k.id = p.kamar_id
  where p.owner_id = (select auth.uid())
    and p.tanggal_masuk <= v_akhir
    and (p.tanggal_keluar is null or p.tanggal_keluar >= v_awal)
  on conflict (penghuni_id, periode) do nothing;

  get diagnostics v_jumlah = row_count;
  return v_jumlah;
end;
$$;

revoke execute on function public.siapkan_tagihan(date) from public, anon;
grant execute on function public.siapkan_tagihan(date) to authenticated;

-- =========================================
-- Tahap 4: daftarkan kos + buat kamar otomatis
-- =========================================
create or replace function public.daftarkan_kos(
  p_nama text,
  p_alamat text,
  p_jumlah_kamar int,
  p_harga int,
  p_tgl_jatuh_tempo smallint
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_kos uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'Silakan masuk dulu.';
  end if;
  if exists (select 1 from public.kos where owner_id = (select auth.uid())) then
    raise exception 'Kamu sudah punya kos terdaftar.';
  end if;
  if p_jumlah_kamar is null or p_jumlah_kamar < 1 or p_jumlah_kamar > 100 then
    raise exception 'Jumlah kamar harus 1 sampai 100.';
  end if;

  insert into public.kos (nama, alamat, tgl_jatuh_tempo)
  values (trim(p_nama), nullif(trim(p_alamat), ''), p_tgl_jatuh_tempo)
  returning id into v_kos;

  insert into public.kamar (kos_id, nomor, harga)
  select v_kos, lpad(n::text, 2, '0'), p_harga
  from generate_series(1, p_jumlah_kamar) as n;

  return v_kos;
end;
$$;

revoke execute on function public.daftarkan_kos(text, text, int, int, smallint) from public, anon;
grant execute on function public.daftarkan_kos(text, text, int, int, smallint) to authenticated;

-- =========================================
-- A3: batas kamar per paket (gratis = 5)
-- =========================================
create table public.langganan (
  owner_id uuid primary key references auth.users (id) on delete cascade,
  batas_kamar integer not null default 5 check (batas_kamar between 1 and 1000),
  diperbarui_pada timestamptz not null default now()
);
comment on table public.langganan is
  'Diubah admin lewat SQL Editor. Pemilik tanpa baris di sini = paket gratis 5 kamar.';

revoke all on table public.langganan from anon, authenticated;
grant select on table public.langganan to authenticated;

alter table public.langganan enable row level security;

create policy "pemilik lihat langganan" on public.langganan
  for select to authenticated
  using (owner_id = (select auth.uid()));

-- Tolak kamar baru kalau jumlahnya sudah mencapai batas paket
create or replace function public.cek_batas_kamar()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_batas integer;
  v_jumlah integer;
begin
  -- Cegah dua penambahan bersamaan menembus batas
  perform pg_advisory_xact_lock(hashtextextended(new.owner_id::text, 0));

  select coalesce(
    (select l.batas_kamar from public.langganan l where l.owner_id = new.owner_id),
    5
  ) into v_batas;

  select count(*) into v_jumlah from public.kamar k where k.owner_id = new.owner_id;

  if v_jumlah >= v_batas then
    raise exception 'Paket kamu maksimal % kamar. Hubungi kami untuk menambah kamar.', v_batas;
  end if;

  return new;
end;
$$;

create trigger kamar_cek_batas
  before insert on public.kamar
  for each row execute function public.cek_batas_kamar();

-- Ini SQL yang sama yang nanti kamu pakai untuk meng-upgrade pemilik kos yang sudah membayar. Cukup ganti email dan angkanya.
insert into public.langganan (owner_id, batas_kamar)
select id, 6 from auth.users where email = 'EMAIL_USER@gmail.com'
on conflict (owner_id) do update
  set batas_kamar = excluded.batas_kamar, diperbarui_pada = now();

-- =========================================
-- Khaa Kos · data contoh untuk akun demo
-- Jalankan di SQL Editor. Aman diulang: data lama akun demo dihapus dulu.
-- Ganti email di baris v_email dengan email akun demo.
-- =========================================
do $$
declare
  v_email text := 'EMAIL_DEMO@gmail.com';
  v_wa text := '6285174311704'; -- semua penghuni contoh memakai nomor admin, supaya tombol Ingatkan aman dicoba
  v_owner uuid;
  v_kos uuid;
  v_kamar uuid;
  v_penghuni uuid;
  v_hari_ini date := (now() at time zone 'Asia/Jakarta')::date;
  v_bulan_ini date := date_trunc('month', now() at time zone 'Asia/Jakarta')::date;
  v_periode date;
  v_tempo date;
  r record;
  b int;
begin
  select id into v_owner from auth.users where email = v_email;
  if v_owner is null then
    raise exception 'Akun % belum terdaftar. Daftar dulu lewat aplikasi.', v_email;
  end if;

  -- Hapus data lama, HANYA milik akun demo ini
  delete from public.tagihan where owner_id = v_owner;
  delete from public.penghuni where owner_id = v_owner;
  delete from public.kamar where owner_id = v_owner;
  delete from public.kos where owner_id = v_owner;

  -- Akun demo boleh 12 kamar
  insert into public.langganan (owner_id, batas_kamar)
  values (v_owner, 12)
  on conflict (owner_id) do update set batas_kamar = 12, diperbarui_pada = now();

  insert into public.kos (owner_id, nama, alamat, tgl_jatuh_tempo)
  values (v_owner, 'Kos Melati', 'Jl. Melati No. 12, Medan', 10)
  returning id into v_kos;

  for r in
    select * from (values
      ('01', 850000, 'Rina',  10, 14, 'lunas'),
      ('02', 850000, 'Budi',  10,  9, 'lunas'),
      ('03', 850000, 'Sari',   1,  7, 'belum'),
      ('04', 850000, 'Dimas', 10, 12, 'lunas'),
      ('05', 750000, null,  null, null, null),
      ('06', 750000, 'Yanti', 28,  5, 'belum'),
      ('07', 750000, 'Andi',  10, 20, 'lunas'),
      ('08', 750000, 'Fitri', 10,  4, 'lunas'),
      ('09', 650000, 'Tigor', 25,  6, 'belum'),
      ('10', 650000, 'Maria', 10, 16, 'lunas'),
      ('11', 650000, 'Kevin', 10,  8, 'lunas'),
      ('12', 650000, 'Lia',   28,  3, 'belum')
    ) as t(nomor, harga, nama, tempo, lama_bulan, bulan_ini)
  loop
    insert into public.kamar (owner_id, kos_id, nomor, harga)
    values (v_owner, v_kos, r.nomor, r.harga)
    returning id into v_kamar;

    continue when r.nama is null; -- kamar 05 dibiarkan kosong

    insert into public.penghuni (owner_id, kamar_id, nama, no_wa, tanggal_masuk, tgl_jatuh_tempo)
    values (v_owner, v_kamar, r.nama, v_wa, (v_bulan_ini - make_interval(months => r.lama_bulan))::date + 2, r.tempo)
    returning id into v_penghuni;

    -- Tagihan 3 bulan terakhir: dua bulan lalu lunas semua, bulan ini sesuai kolom bulan_ini
    for b in 0..2 loop
      v_periode := (v_bulan_ini - make_interval(months => b))::date;
      v_tempo := make_date(
        extract(year from v_periode)::int,
        extract(month from v_periode)::int,
        least(r.tempo, extract(day from (v_periode + interval '1 month - 1 day'))::int)
      );

      if b > 0 or r.bulan_ini = 'lunas' then
        insert into public.tagihan (owner_id, penghuni_id, periode, jumlah, jatuh_tempo, dibayar_pada, metode)
        values (v_owner, v_penghuni, v_periode, r.harga, v_tempo,
                greatest(v_periode, least(v_tempo - 2, v_hari_ini)),
                case when r.nomor::int % 2 = 0 then 'transfer' else 'tunai' end);
      else
        insert into public.tagihan (owner_id, penghuni_id, periode, jumlah, jatuh_tempo)
        values (v_owner, v_penghuni, v_periode, r.harga, v_tempo);
      end if;
    end loop;
  end loop;
end;
$$;