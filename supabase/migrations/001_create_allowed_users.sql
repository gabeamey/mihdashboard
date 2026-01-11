-- Create allowed_users table
CREATE TABLE IF NOT EXISTS allowed_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  created_by UUID REFERENCES auth.users(id),
  notes TEXT
);

-- Add RLS (Row Level Security) policies
ALTER TABLE allowed_users ENABLE ROW LEVEL SECURITY;

-- Service role can do everything (for admin scripts)
CREATE POLICY "Service role can manage allowed_users"
  ON allowed_users
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Authenticated users can only read their own email
CREATE POLICY "Users can read their own email"
  ON allowed_users
  FOR SELECT
  TO authenticated
  USING (auth.email() = email);

-- Create index for faster email lookups
CREATE INDEX idx_allowed_users_email ON allowed_users(email);

-- Add helpful comment
COMMENT ON TABLE allowed_users IS 'List of email addresses allowed to access the MIH dashboard';
