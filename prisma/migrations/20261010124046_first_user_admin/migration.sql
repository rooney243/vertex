CREATE UNIQUE INDEX "only_one_admin"
ON "user" ("role")
WHERE "role" = 'admin';

CREATE OR REPLACE FUNCTION assign_first_admin_role()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(741852, 963);

  IF EXISTS (
    SELECT 1 FROM "user" WHERE "role" = 'admin'
  ) THEN
    NEW."role" := 'user';
  ELSE
    NEW."role" := 'admin';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER assign_first_admin_role_trigger
BEFORE INSERT ON "user"
FOR EACH ROW
EXECUTE FUNCTION assign_first_admin_role();