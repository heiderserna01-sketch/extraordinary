-- ===== Gestión de administradores (solo el súper admin agrega/quita accesos) =====
create extension if not exists pgcrypto with schema extensions;
alter table public.admins add column if not exists name text;
alter table public.admins add column if not exists role text not null default 'admin';
alter table public.admins drop constraint if exists admins_role_check;
alter table public.admins add constraint admins_role_check check (role in ('super','admin'));
-- El primer súper admin se asigna a mano:  update public.admins set role='super' where user_id = '<uuid>';

create or replace function public.is_super() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid() and role = 'super')
$$;

drop function if exists public.list_admins();
create or replace function public.list_admins()
returns table(user_id uuid, email text, name text, role text, created_at timestamptz, is_me boolean)
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'NO_AUTORIZADO'; end if;
  return query select a.user_id, u.email::text, a.name, a.role, u.created_at, a.user_id = auth.uid()
    from public.admins a join auth.users u on u.id = a.user_id order by (a.role='super') desc, u.created_at;
end $$;

create or replace function public.create_admin(p_email text, p_password text, p_name text default null)
returns text language plpgsql security definer set search_path = public, auth, extensions as $$
declare v_email text := lower(btrim(p_email)); v_id uuid; v_name text := nullif(left(btrim(coalesce(p_name,'')),60),'');
begin
  if not public.is_super() then raise exception 'SOLO_SUPER_ADMIN'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'CORREO_INVALIDO'; end if;
  select id into v_id from auth.users where lower(email) = v_email;
  if v_id is not null then
    insert into public.admins(user_id,name) values (v_id,v_name) on conflict (user_id) do update set name = coalesce(excluded.name, public.admins.name);
    return 'existente';
  end if;
  if length(coalesce(p_password,'')) < 10 then raise exception 'CLAVE_CORTA'; end if;
  v_id := gen_random_uuid();
  insert into auth.users (instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
    raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change,email_change_token_new)
  values ('00000000-0000-0000-0000-000000000000',v_id,'authenticated','authenticated',v_email,
    crypt(p_password, gen_salt('bf',10)),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','');
  insert into auth.identities (id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
  values (gen_random_uuid(),v_id,v_id::text,jsonb_build_object('sub',v_id::text,'email',v_email,'email_verified',true),'email',now(),now(),now());
  insert into public.admins(user_id,name,role) values (v_id,v_name,'admin');
  return 'creado';
end $$;

create or replace function public.set_admin_name(p_user_id uuid, p_name text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'NO_AUTORIZADO'; end if;
  if p_user_id <> auth.uid() and not public.is_super() then raise exception 'SOLO_SUPER_ADMIN'; end if;
  update public.admins set name = nullif(left(btrim(coalesce(p_name,'')),60),'') where user_id = p_user_id;
end $$;

create or replace function public.remove_admin(p_user_id uuid)
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_super() then raise exception 'SOLO_SUPER_ADMIN'; end if;
  if p_user_id = auth.uid() then raise exception 'NO_PUEDES_QUITARTE'; end if;
  delete from public.admins where user_id = p_user_id;
end $$;

create or replace function public.reset_admin_password(p_user_id uuid, p_password text)
returns void language plpgsql security definer set search_path = public, auth, extensions as $$
begin
  if not public.is_super() then raise exception 'SOLO_SUPER_ADMIN'; end if;
  if p_user_id = auth.uid() then raise exception 'USA_CAMBIAR_CLAVE'; end if;
  if not exists (select 1 from public.admins where user_id = p_user_id) then raise exception 'NO_ES_ADMIN'; end if;
  if length(coalesce(p_password,'')) < 10 then raise exception 'CLAVE_CORTA'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf',10)), updated_at = now() where id = p_user_id;
end $$;

revoke all on function public.is_super(), public.list_admins(), public.create_admin(text,text,text), public.set_admin_name(uuid,text), public.remove_admin(uuid), public.reset_admin_password(uuid,text) from public, anon;
grant execute on function public.is_super(), public.list_admins(), public.create_admin(text,text,text), public.set_admin_name(uuid,text), public.remove_admin(uuid), public.reset_admin_password(uuid,text) to authenticated;
