create table if not exists contact_messages (
  id bigserial primary key,
  name text not null,
  email text not null,
  mobile text,
  message text not null,
  locale text not null default 'ar',
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx
  on contact_messages (created_at desc);
