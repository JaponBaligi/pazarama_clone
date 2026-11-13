DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'pazarama') THEN
    CREATE ROLE pazarama LOGIN PASSWORD 'pazarama';
  END IF;
END
$$;

SELECT 'CREATE DATABASE pazarama OWNER pazarama'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'pazarama')\gexec

GRANT ALL PRIVILEGES ON DATABASE pazarama TO pazarama;
