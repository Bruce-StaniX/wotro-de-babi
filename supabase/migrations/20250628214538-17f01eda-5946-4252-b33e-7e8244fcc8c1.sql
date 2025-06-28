
-- Create a table for hotel ratings
CREATE TABLE public.hotel_ratings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  hotel_id TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, hotel_id)
);

-- Add Row Level Security (RLS)
ALTER TABLE public.hotel_ratings ENABLE ROW LEVEL SECURITY;

-- Create policy that allows users to view all ratings (for calculating averages)
CREATE POLICY "Users can view all ratings" 
  ON public.hotel_ratings 
  FOR SELECT 
  USING (true);

-- Create policy that allows users to insert their own ratings
CREATE POLICY "Users can create their own ratings" 
  ON public.hotel_ratings 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Create policy that allows users to update their own ratings
CREATE POLICY "Users can update their own ratings" 
  ON public.hotel_ratings 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Create policy that allows users to delete their own ratings
CREATE POLICY "Users can delete their own ratings" 
  ON public.hotel_ratings 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Create an index for better performance when querying ratings by hotel
CREATE INDEX idx_hotel_ratings_hotel_id ON public.hotel_ratings(hotel_id);
CREATE INDEX idx_hotel_ratings_user_hotel ON public.hotel_ratings(user_id, hotel_id);
