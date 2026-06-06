-- Topman Bookshop Enterprise Management System
-- Developed by CEM PAGES
-- Run this inside Supabase SQL Editor.

create extension if not exists "uuid-ossp";

create table if not exists public.departments (
  id uuid primary key default uuid_generate_v4(),
  department_code text unique,
  department_name text not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists public.positions (
  id uuid primary key default uuid_generate_v4(),
  department_id uuid references public.departments(id),
  position_name text not null,
  base_salary numeric(12,2) default 0,
  description text,
  created_at timestamptz default now()
);

create table if not exists public.employees (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id),
  employee_number text unique not null,
  first_name text not null,
  middle_name text,
  last_name text not null,
  gender text,
  date_of_birth date,
  national_id_number text,
  phone_number text,
  email text,
  address text,
  emergency_contact_name text,
  emergency_contact_phone text,
  department_id uuid references public.departments(id),
  position_id uuid references public.positions(id),
  employment_date date default current_date,
  employment_status text default 'Active',
  photo_url text,
  created_at timestamptz default now(),
  updated_at timestamptz
);

create table if not exists public.attendance (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  attendance_date date not null,
  clock_in_time timestamptz,
  clock_out_time timestamptz,
  hours_worked numeric(6,2),
  overtime_hours numeric(6,2) default 0,
  attendance_status text default 'Present',
  remarks text,
  created_at timestamptz default now()
);

create table if not exists public.salary_structures (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  salary_type text not null default 'Monthly',
  basic_salary numeric(12,2) default 0,
  daily_rate numeric(12,2) default 0,
  hourly_rate numeric(12,2) default 0,
  overtime_rate numeric(12,2) default 0,
  effective_date date default current_date,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.payroll_periods (
  id uuid primary key default uuid_generate_v4(),
  month int not null,
  year int not null,
  start_date date not null,
  end_date date not null,
  status text default 'Open',
  created_at timestamptz default now()
);

create table if not exists public.payroll_records (
  id uuid primary key default uuid_generate_v4(),
  payroll_period_id uuid references public.payroll_periods(id),
  employee_id uuid references public.employees(id),
  days_worked int default 0,
  total_hours_worked numeric(8,2) default 0,
  overtime_hours numeric(8,2) default 0,
  basic_salary numeric(12,2) default 0,
  overtime_pay numeric(12,2) default 0,
  allowances numeric(12,2) default 0,
  deductions numeric(12,2) default 0,
  gross_pay numeric(12,2) default 0,
  net_pay numeric(12,2) default 0,
  status text default 'Draft',
  created_at timestamptz default now()
);

create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  category_name text not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists public.authors (
  id uuid primary key default uuid_generate_v4(),
  author_name text not null,
  biography text,
  created_at timestamptz default now()
);

create table if not exists public.publishers (
  id uuid primary key default uuid_generate_v4(),
  publisher_name text not null,
  contact_email text,
  contact_phone text,
  address text,
  created_at timestamptz default now()
);

create table if not exists public.books (
  id uuid primary key default uuid_generate_v4(),
  isbn text,
  barcode text unique,
  title text not null,
  author_id uuid references public.authors(id),
  publisher_id uuid references public.publishers(id),
  category_id uuid references public.categories(id),
  edition text,
  description text,
  cost_price numeric(12,2) default 0,
  selling_price numeric(12,2) default 0,
  reorder_level int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz
);

create table if not exists public.inventory (
  id uuid primary key default uuid_generate_v4(),
  book_id uuid not null references public.books(id) on delete cascade,
  quantity_available int default 0,
  quantity_reserved int default 0,
  quantity_damaged int default 0,
  last_updated_at timestamptz default now()
);

create table if not exists public.stock_movements (
  id uuid primary key default uuid_generate_v4(),
  book_id uuid references public.books(id),
  movement_type text not null,
  quantity int not null,
  reference_number text,
  performed_by uuid references public.employees(id),
  movement_date timestamptz default now(),
  remarks text
);

create table if not exists public.customers (
  id uuid primary key default uuid_generate_v4(),
  customer_code text unique,
  full_name text,
  phone_number text,
  email text,
  address text,
  customer_type text default 'Retail',
  created_at timestamptz default now()
);

create table if not exists public.sales (
  id uuid primary key default uuid_generate_v4(),
  sale_number text unique not null,
  customer_id uuid references public.customers(id),
  employee_id uuid references public.employees(id),
  sale_date timestamptz default now(),
  sub_total numeric(12,2) default 0,
  discount_amount numeric(12,2) default 0,
  tax_amount numeric(12,2) default 0,
  total_amount numeric(12,2) default 0,
  payment_status text default 'Paid',
  sale_status text default 'Completed',
  created_at timestamptz default now()
);

create table if not exists public.sale_items (
  id uuid primary key default uuid_generate_v4(),
  sale_id uuid references public.sales(id) on delete cascade,
  book_id uuid references public.books(id),
  quantity int not null,
  unit_price numeric(12,2) not null,
  discount_amount numeric(12,2) default 0,
  line_total numeric(12,2) not null
);

create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  sale_id uuid references public.sales(id) on delete cascade,
  payment_method text not null,
  amount_paid numeric(12,2) not null,
  transaction_reference text,
  payment_date timestamptz default now(),
  received_by uuid references public.employees(id)
);

-- Basic Row Level Security. For development this allows authenticated users to use the system.
-- Later we will tighten this by role: Admin, Manager, HR, Accountant, Warehouse, Sales.
alter table public.departments enable row level security;
alter table public.positions enable row level security;
alter table public.employees enable row level security;
alter table public.attendance enable row level security;
alter table public.salary_structures enable row level security;
alter table public.payroll_periods enable row level security;
alter table public.payroll_records enable row level security;
alter table public.categories enable row level security;
alter table public.authors enable row level security;
alter table public.publishers enable row level security;
alter table public.books enable row level security;
alter table public.inventory enable row level security;
alter table public.stock_movements enable row level security;
alter table public.customers enable row level security;
alter table public.sales enable row level security;
alter table public.sale_items enable row level security;
alter table public.payments enable row level security;

create policy "Authenticated users can manage departments" on public.departments for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage positions" on public.positions for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage employees" on public.employees for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage attendance" on public.attendance for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage salary structures" on public.salary_structures for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage payroll periods" on public.payroll_periods for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage payroll records" on public.payroll_records for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage categories" on public.categories for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage authors" on public.authors for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage publishers" on public.publishers for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage books" on public.books for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage inventory" on public.inventory for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage stock movements" on public.stock_movements for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage customers" on public.customers for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage sales" on public.sales for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage sale items" on public.sale_items for all to authenticated using (true) with check (true);
create policy "Authenticated users can manage payments" on public.payments for all to authenticated using (true) with check (true);

insert into public.departments (department_code, department_name) values
('MGMT','Management'),('HR','Human Resources'),('SALES','Sales'),('WH','Warehouse'),('ACC','Accounts')
on conflict do nothing;

insert into public.categories (category_name) values
('Textbooks'),('Children Books'),('Stationery'),('Office Supplies'),('Religious Books')
on conflict do nothing;
