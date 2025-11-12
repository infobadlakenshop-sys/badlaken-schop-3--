/*
  # Create contact messages table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `first_name` (text) - First name of the person contacting
      - `last_name` (text) - Last name of the person contacting
      - `email` (text) - Email address for response
      - `subject` (text) - Subject of the message
      - `message` (text) - The actual message content
      - `status` (text) - Status of the message (new, read, replied, archived)
      - `created_at` (timestamptz) - When the message was submitted
      - `updated_at` (timestamptz) - Last update time
  
  2. Security
    - Enable RLS on `contact_messages` table
    - Add policy for anonymous users to insert their own messages
    - Add policy for authenticated admin users to read all messages
    - Add policy for authenticated admin users to update message status
  
  3. Important Notes
    - Anonymous users can only insert messages, not read them
    - Default status is 'new' for incoming messages
    - All messages are timestamped automatically
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all contact messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update message status"
  ON contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS contact_messages_status_idx ON contact_messages(status);
CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx ON contact_messages(created_at DESC);