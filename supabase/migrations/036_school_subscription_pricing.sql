-- Eugene EduTech annual school subscriptions.
-- The existing 9-argument school application RPC remains unchanged for older clients.
alter table public.schools
  add column if not exists school_category text,
  add column if not exists subscription_package text,
  add column if not exists annual_subscription_kes integer,
  add column if not exists payment_status text not null default 'unpaid',
  add column if not exists payment_reference text,
  add column if not exists paid_at timestamptz;

alter table public.schools
  drop constraint if exists schools_school_category_check;
alter table public.schools
  add constraint schools_school_category_check
  check (school_category is null or school_category in ('public', 'private'));

alter table public.schools
  drop constraint if exists schools_subscription_package_check;
alter table public.schools
  add constraint schools_subscription_package_check
  check (subscription_package is null or subscription_package in ('Basic', 'Standard', 'Premium', 'Super'));

alter table public.schools
  drop constraint if exists schools_annual_subscription_kes_check;
alter table public.schools
  add constraint schools_annual_subscription_kes_check
  check (annual_subscription_kes is null or annual_subscription_kes > 0);

alter table public.schools
  drop constraint if exists schools_payment_status_check;
alter table public.schools
  add constraint schools_payment_status_check
  check (payment_status in ('unpaid', 'pending', 'paid', 'failed', 'refunded'));

create or replace function public.submit_school_application(
  p_school_name text,
  p_school_type text,
  p_applicant_name text,
  p_contact_email text,
  p_contact_phone text,
  p_county text,
  p_sub_county text,
  p_address text,
  p_registration_number text,
  p_school_category text,
  p_subscription_package text
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_application_number text;
  v_amount integer;
begin
  if p_school_category not in ('public', 'private') then
    raise exception 'Please select a valid school category.';
  end if;

  v_amount := case p_school_category
    when 'public' then case p_subscription_package
      when 'Basic' then 10000
      when 'Standard' then 15000
      when 'Premium' then 20000
      when 'Super' then 25000
      else null end
    when 'private' then case p_subscription_package
      when 'Basic' then 18000
      when 'Standard' then 24000
      when 'Premium' then 30000
      when 'Super' then 36000
      else null end
  end;

  if v_amount is null then
    raise exception 'Please select a valid subscription package.';
  end if;

  v_application_number := public.submit_school_application(
    p_school_name => p_school_name,
    p_school_type => p_school_type,
    p_applicant_name => p_applicant_name,
    p_contact_email => p_contact_email,
    p_contact_phone => p_contact_phone,
    p_county => p_county,
    p_sub_county => p_sub_county,
    p_address => p_address,
    p_registration_number => p_registration_number
  )::text;

  update public.schools
  set school_category = p_school_category,
      subscription_package = p_subscription_package,
      annual_subscription_kes = v_amount,
      payment_status = 'unpaid',
      payment_reference = null,
      paid_at = null
  where application_number::text = v_application_number;

  if not found then
    raise exception 'The school application was created but its subscription details could not be saved. Contact platform support with reference %.', v_application_number;
  end if;

  return v_application_number;
end;
$$;

grant execute on function public.submit_school_application(text,text,text,text,text,text,text,text,text,text,text) to anon, authenticated;
