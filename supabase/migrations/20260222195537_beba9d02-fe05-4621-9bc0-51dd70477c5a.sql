
-- Create interior_projects table
CREATE TABLE public.interior_projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT DEFAULT '',
  content TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Residential',
  service_type TEXT NOT NULL DEFAULT 'Full Home Interior',
  location TEXT DEFAULT '',
  client_name TEXT DEFAULT '',
  project_area TEXT DEFAULT '',
  duration TEXT DEFAULT '',
  budget_range TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active',
  is_featured BOOLEAN DEFAULT false,
  before_image_url TEXT DEFAULT '',
  after_image_url TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  gallery_images TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.interior_projects ENABLE ROW LEVEL SECURITY;

-- Admin can manage
CREATE POLICY "Admins can manage interior projects"
ON public.interior_projects
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Public can view active
CREATE POLICY "Public can view active interior projects"
ON public.interior_projects
FOR SELECT
TO anon, authenticated
USING (status = 'active');

-- Trigger for updated_at
CREATE TRIGGER update_interior_projects_updated_at
BEFORE UPDATE ON public.interior_projects
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
