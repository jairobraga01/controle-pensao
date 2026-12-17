-- Rotina "Manter banco ativo": o Supabase grátis passou a não contar leituras simples
-- (GET pela API) como uso, e pausou o banco em dez/2026 mesmo com a consulta diária.
-- Esta função grava uma linha pequena (escrita de verdade no banco) e apaga as antigas,
-- então a tabela nunca passa de 30 linhas. Não toca em nenhum dado do app.
create table if not exists manter_ativo (
  id bigint generated always as identity primary key,
  em timestamptz not null default now()
);
alter table manter_ativo enable row level security; -- ninguém lê ou grava direto

create or replace function manter_ativo_ping()
returns timestamptz
language sql
security definer
set search_path = public
as $$
  insert into manter_ativo default values;
  delete from manter_ativo
   where id not in (select id from manter_ativo order by id desc limit 30);
  select now();
$$;

revoke execute on function manter_ativo_ping() from public;
grant execute on function manter_ativo_ping() to anon;
