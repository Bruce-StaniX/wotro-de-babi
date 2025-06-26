
-- Créer une contrainte unique sur user_id pour éviter les doublons
ALTER TABLE public.user_roles 
ADD CONSTRAINT user_roles_user_id_unique UNIQUE (user_id);

-- Insérer le rôle super-admin pour votre utilisateur
INSERT INTO public.user_roles (user_id, role) 
VALUES ('53ba8d78-f53e-4a97-a2bf-0e3abea264d1', 'super-admin')
ON CONFLICT (user_id) DO UPDATE SET 
  role = 'super-admin',
  updated_at = NOW();
