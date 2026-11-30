create table if not exists products (
  nafdac text primary key,
  name text not null,
  category text not null,
  source text not null,
  manufacturer text not null,
  address text not null,
  phone text not null,
  email text not null,
  approved date not null,
  expires date not null,
  ingredients text not null,
  allergens text not null,
  barcode text unique
);

create table if not exists sellers (
  id serial primary key,
  name text not null unique,
  area text not null,
  category text not null,
  verified boolean not null default false
);

create table if not exists reports (
  id serial primary key,
  product text not null,
  seller text,
  city text not null,
  address text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists comments (
  id serial primary key,
  report_id int not null references reports(id) on delete cascade,
  author text not null,
  body text not null,
  likes int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists comments_report_idx on comments(report_id);
create index if not exists reports_created_idx on reports(created_at desc);
