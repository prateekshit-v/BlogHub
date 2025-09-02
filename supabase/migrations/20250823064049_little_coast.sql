/*
  # Create posts table for blogging website

  1. New Tables
    - `posts`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `content` (text, required)
      - `author` (text, required)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `posts` table
    - Add policy for public read access
    - Add policy for public write access (for demo purposes)

  3. Features
    - Auto-updating timestamps
    - UUID primary keys
    - Proper constraints and defaults
*/

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (length(title) > 0),
  content text NOT NULL CHECK (length(content) > 0),
  author text NOT NULL CHECK (length(author) > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for demo purposes)
CREATE POLICY "Posts are publicly readable"
  ON posts
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Posts are publicly writable"
  ON posts
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Posts are publicly updatable"
  ON posts
  FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Posts are publicly deletable"
  ON posts
  FOR DELETE
  TO public
  USING (true);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_posts_updated_at
    BEFORE UPDATE ON posts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();