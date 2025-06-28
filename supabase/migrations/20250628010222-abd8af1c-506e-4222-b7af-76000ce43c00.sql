
-- Corriger la fonction has_role pour éviter les conflits de noms de paramètres
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean AS $$
BEGIN
  SET search_path TO public;
  
  RETURN EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_roles.user_id = _user_id 
    AND user_roles.role = _role
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Corriger la fonction get_user_role pour retourner le bon type
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id uuid)
RETURNS app_role AS $$
BEGIN
  SET search_path TO public;
  
  RETURN (
    SELECT role FROM user_roles 
    WHERE user_roles.user_id = _user_id 
    LIMIT 1
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Corriger la fonction handle_new_user pour utiliser la table profiles existante
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  SET search_path TO public;
  
  INSERT INTO user_roles (user_id, role)
  VALUES (NEW.id, 'client');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Corriger la fonction handle_new_user_profile pour utiliser la table profiles existante
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger AS $$
BEGIN
  SET search_path TO public;
  
  INSERT INTO profiles (user_id, email, full_name)
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email)
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
