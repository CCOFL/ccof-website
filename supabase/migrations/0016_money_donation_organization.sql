-- The Children's Collective of Florida: business/organization attribution
-- on money gifts (2026-12-15)
-- Run ONCE in the Supabase SQL editor (Dashboard -> SQL -> New query)
-- for project ref: onvrcwpiwqhxaavgbeud
--
-- Backs the optional "Business or organization" custom field on the Stripe
-- hosted checkout page and the matching input on the /admin offline-gift
-- form. Self-reported attribution only; the donor of record is unchanged
-- and receipts are untouched. Nullable, and the existing insert/update/
-- select policies on money_donations already cover the new column.

alter table public.money_donations
  add column if not exists organization text;
