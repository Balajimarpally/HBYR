/*
  # H-BY-R Database Schema

  1. New Tables
    - `designs`
      - `id` (uuid, primary key)
      - `title` (text, design name)
      - `description` (text, design details)
      - `image_url` (text, link to design image)
      - `is_featured` (boolean, show on homepage)
      - `created_at` (timestamptz)
    
    - `interest_submissions`
      - `id` (uuid, primary key)
      - `name` (text, customer name)
      - `mobile` (text, phone number)
      - `email` (text, email address)
      - `design_id` (uuid, nullable, reference to designs)
      - `design_title` (text, nullable, design name snapshot)
      - `source_page` (text, which page form was submitted from)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on both tables
    - Public read access for designs
    - Public insert access for interest submissions
    - No update/delete access for public users
*/

CREATE TABLE IF NOT EXISTS designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  image_url text NOT NULL,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS interest_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  design_id uuid REFERENCES designs(id),
  design_title text,
  source_page text DEFAULT 'home',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE interest_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view designs"
  ON designs FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can submit interest"
  ON interest_submissions FOR INSERT
  TO anon
  WITH CHECK (true);

INSERT INTO designs (title, description, image_url, is_featured) VALUES
  ('Golden Silk Harmony', 'Handcrafted silk bangles with gold thread weaving', 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800', true),
  ('Royal Burgundy Collection', 'Rich burgundy silk with delicate gold patterns', 'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=800', true),
  ('Teal Elegance', 'Deep teal silk bangles with silver accents', 'https://images.pexels.com/photos/1454173/pexels-photo-1454173.jpeg?auto=compress&cs=tinysrgb&w=800', true),
  ('Pearl White Blossom', 'Pure white silk with pearl embellishments', 'https://images.pexels.com/photos/1454174/pexels-photo-1454174.jpeg?auto=compress&cs=tinysrgb&w=800', false),
  ('Emerald Dreams', 'Vibrant emerald silk with gold threading', 'https://images.pexels.com/photos/1454175/pexels-photo-1454175.jpeg?auto=compress&cs=tinysrgb&w=800', false),
  ('Crimson Rose', 'Deep red silk bangles with rose patterns', 'https://images.pexels.com/photos/1454176/pexels-photo-1454176.jpeg?auto=compress&cs=tinysrgb&w=800', false);