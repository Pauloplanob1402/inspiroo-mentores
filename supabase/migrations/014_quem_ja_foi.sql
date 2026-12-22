-- Quem já foi: campos de verificação sem guardar documento
alter table mentors add column if not exists profession text;
alter table mentors add column if not exists city_pt text;
alter table mentors add column if not exists verified_at timestamptz;
-- Sem preço por enquanto (decisão 22/12/2026): preço só depois que a ideia pegar.
alter table mentor_applications add column if not exists kind text not null default 'participante' check (kind in ('participante','interessado'));
