/*
  # Add Carousel Images Support to Instagram Posts

  1. Changes
    - Add `carousel_images` column to store array of image URLs for carousel posts
    - This allows us to store all images from multi-image posts
    
  2. Notes
    - Uses jsonb array to store multiple image URLs
    - Single image posts will have null or single-item array
    - Carousel posts will have multiple URLs
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'instagram_posts' AND column_name = 'carousel_images'
  ) THEN
    ALTER TABLE instagram_posts ADD COLUMN carousel_images jsonb;
  END IF;
END $$;
