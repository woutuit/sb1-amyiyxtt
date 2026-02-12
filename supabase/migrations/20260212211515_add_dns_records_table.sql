/*
  # Add DNS Records Management

  1. New Tables
    - `dns_records`
      - `id` (uuid, primary key)
      - `domain_id` (uuid, foreign key to domains)
      - `record_type` (text) - Type of DNS record (A, AAAA, CNAME, MX, TXT, etc.)
      - `name` (text) - Record name/subdomain
      - `value` (text) - Record value/target
      - `ttl` (integer) - Time to live in seconds
      - `priority` (integer) - Priority for MX records
      - `status` (text) - active, pending, disabled
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `dns_records` table
    - Add policies for authenticated users to manage their own DNS records
*/

CREATE TABLE IF NOT EXISTS dns_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_id uuid NOT NULL REFERENCES domains(id) ON DELETE CASCADE,
  record_type text NOT NULL CHECK (record_type IN ('A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'SRV', 'CAA')),
  name text NOT NULL,
  value text NOT NULL,
  ttl integer DEFAULT 3600,
  priority integer DEFAULT 0,
  status text DEFAULT 'active' CHECK (status IN ('active', 'pending', 'disabled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE dns_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their DNS records"
  ON dns_records FOR SELECT
  TO authenticated
  USING (
    domain_id IN (
      SELECT id FROM domains WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their DNS records"
  ON dns_records FOR INSERT
  TO authenticated
  WITH CHECK (
    domain_id IN (
      SELECT id FROM domains WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their DNS records"
  ON dns_records FOR UPDATE
  TO authenticated
  USING (
    domain_id IN (
      SELECT id FROM domains WHERE user_id = auth.uid()
    )
  )
  WITH CHECK (
    domain_id IN (
      SELECT id FROM domains WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete their DNS records"
  ON dns_records FOR DELETE
  TO authenticated
  USING (
    domain_id IN (
      SELECT id FROM domains WHERE user_id = auth.uid()
    )
  );

CREATE INDEX IF NOT EXISTS idx_dns_records_domain_id ON dns_records(domain_id);
CREATE INDEX IF NOT EXISTS idx_dns_records_type ON dns_records(record_type);