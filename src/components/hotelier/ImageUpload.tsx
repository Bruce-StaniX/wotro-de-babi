
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Upload, X, Image } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onImagesChange: (images: File[]) => void;
  maxImages?: number;
  maxSizeInMB?: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  onImagesChange, 
  maxImages = 5, 
  maxSizeInMB = 5 
}) => {
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    // Filtrer les fichiers valides
    const validFiles = files.filter(file => {
      const isValidType = file.type.startsWith('image/');
      const isValidSize = file.size <= maxSizeInMB * 1024 * 1024;
      
      if (!isValidType) {
        toast({
          title: "Type de fichier non supporté",
          description: `${file.name} n'est pas un fichier image valide.`,
          variant: "destructive"
        });
        return false;
      }
      
      if (!isValidSize) {
        toast({
          title: "Fichier trop volumineux",
          description: `${file.name} dépasse la taille limite de ${maxSizeInMB}MB.`,
          variant: "destructive"
        });
        return false;
      }
      
      return true;
    });

    // Vérifier le nombre maximum d'images
    const totalImages = selectedImages.length + validFiles.length;
    if (totalImages > maxImages) {
      toast({
        title: "Limite d'images atteinte",
        description: `Vous ne pouvez télécharger que ${maxImages} images maximum.`,
        variant: "destructive"
      });
      return;
    }

    // Ajouter les nouvelles images
    const newImages = [...selectedImages, ...validFiles];
    setSelectedImages(newImages);
    onImagesChange(newImages);

    // Créer les aperçus
    const newPreviews = validFiles.map(file => URL.createObjectURL(file));
    setPreviews(prev => [...prev, ...newPreviews]);

    // Réinitialiser l'input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    toast({
      title: "Images ajoutées",
      description: `${validFiles.length} image(s) ajoutée(s) avec succès.`,
    });
  };

  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    
    // Libérer l'URL de l'objet
    URL.revokeObjectURL(previews[index]);
    
    setSelectedImages(newImages);
    setPreviews(newPreviews);
    onImagesChange(newImages);

    toast({
      title: "Image supprimée",
      description: "L'image a été retirée de la sélection.",
    });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-[#FFF8F0] text-sm font-medium">
          Photos de l'établissement ({selectedImages.length}/{maxImages})
        </label>
        <p className="text-xs text-gray-400 mt-1">
          JPG, PNG, WebP jusqu'à {maxSizeInMB}MB par image
        </p>
      </div>

      {/* Zone de téléchargement */}
      <div 
        className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:border-[#F6B800] transition-colors"
        onClick={triggerFileInput}
      >
        <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
        <p className="text-sm text-gray-400 mb-1">
          Cliquez pour télécharger des photos
        </p>
        <p className="text-xs text-gray-500">
          ou glissez-déposez vos fichiers ici
        </p>
        <Button 
          type="button"
          variant="outline" 
          className="mt-3 border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
          onClick={triggerFileInput}
        >
          Choisir des fichiers
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Aperçu des images sélectionnées */}
      {selectedImages.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-[#FFF8F0] mb-3">
            Images sélectionnées
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {previews.map((preview, index) => (
              <div key={index} className="relative group">
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src={preview}
                    alt={`Aperçu ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 h-6 w-6"
                  onClick={() => removeImage(index)}
                >
                  <X className="w-3 h-3" />
                </Button>
                <Badge
                  variant="secondary"
                  className="absolute bottom-2 left-2 text-xs bg-black/70 text-white"
                >
                  {(selectedImages[index].size / 1024 / 1024).toFixed(1)}MB
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
