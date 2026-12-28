-- TEMPLATE ONLY. Open the generated file in .notebook/ instead.
SELECT 'Nothing changed. Run the complete .notebook/studio-owner-<timestamp>.sql file instead.' AS instructions;

/* OWNER_SQL
-- Requires the application schema through migration 0001.
BEGIN;
SET LOCAL lock_timeout = '5s';
LOCK TABLE public."user", public.account IN SHARE ROW EXCLUSIVE MODE;

DO $guard$
BEGIN
  IF EXISTS (SELECT 1 FROM public."user") OR EXISTS (SELECT 1 FROM public.account) THEN
    RAISE EXCEPTION 'Studio setup requires empty user and account tables. No credentials changed.';
  END IF;
END
$guard$;

INSERT INTO public."user" (id, name, email, role, created_at, updated_at)
VALUES ({{ownerId}}, 'Owner', {{email}}, 'admin', now(), now());

INSERT INTO public.account
  (id, account_id, provider_id, user_id, password, created_at, updated_at)
VALUES (gen_random_uuid()::text, {{ownerId}}, 'credential', {{ownerId}}, {{hash}}, now(), now());

SELECT u.id AS "DOCS_OWNER_ID", u.email, u.role
FROM public."user" u JOIN public.account a ON a.user_id = u.id
WHERE u.id = {{ownerId}} AND a.provider_id = 'credential';
COMMIT;
*/
