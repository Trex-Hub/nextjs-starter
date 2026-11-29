-- migrate:up
create table note (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references "user" ("id") on delete cascade,
  title text not null,
  body text not null default '',
  created_at timestamptz not null default now()
);

create index note_user_id_idx on note (user_id);

-- migrate:down
drop table note;
