/*
  # Create Instagram Posts Table

  1. New Tables
    - `instagram_posts`
      - `id` (text, primary key) - Instagram post ID
      - `username` (text) - Instagram username
      - `caption` (text) - Post caption/text
      - `media_url` (text) - URL to the post image/video
      - `media_type` (text) - Type of media (image, video, carousel)
      - `permalink` (text) - Link to original Instagram post
      - `timestamp` (timestamptz) - When the post was created on Instagram
      - `created_at` (timestamptz) - When fetched into our database
      - `updated_at` (timestamptz) - Last update time

  2. Security
    - Enable RLS on `instagram_posts` table
    - Add policy for public read access (posts are public on Instagram)
*/

CREATE TABLE IF NOT EXISTS instagram_posts (
  id text PRIMARY KEY,
  username text NOT NULL DEFAULT 'cupe5536',
  caption text,
  media_url text NOT NULL,
  media_type text DEFAULT 'image',
  permalink text NOT NULL,
  timestamp timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE instagram_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view Instagram posts"
  ON instagram_posts
  FOR SELECT
  TO anon, authenticated
  USING (true);