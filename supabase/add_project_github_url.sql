-- Tambahkan kolom github_url (opsional) pada tabel project
alter table project add column if not exists github_url text;
