
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MessageSquare, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContactDialogProps {
  isOpen: boolean;
  onClose: () => void;
  hotelName: string;
  hotelId: string;
}

const ContactDialog = ({ isOpen, onClose, hotelName, hotelId }: ContactDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message || (!formData.email && !formData.phone)) {
      toast({
        title: "Champs manquants",
        description: "Veuillez remplir votre nom, votre message et au moins un moyen de contact.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simuler l'envoi du message
      console.log('Envoi du message de contact:', {
        ...formData,
        hotelId,
        hotelName,
        timestamp: new Date().toISOString()
      });

      // Simuler un délai d'envoi
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast({
        title: "Message envoyé !",
        description: `Votre message a été envoyé à ${hotelName}. Ils vous répondront dans les plus brefs délais.`
      });

      // Réinitialiser le formulaire
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      onClose();
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de l'envoi du message. Veuillez réessayer.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDirectCall = () => {
    // Générer un numéro de téléphone simulé pour l'établissement
    const phoneNumber = "+22505123456";
    
    try {
      // Essayer d'initier un appel sur mobile
      window.location.href = `tel:${phoneNumber}`;
      
      toast({
        title: "Appel en cours...",
        description: `Tentative d'appel vers ${hotelName} au ${phoneNumber}`,
      });
    } catch (error) {
      // Fallback pour les navigateurs desktop
      toast({
        title: "Numéro de téléphone",
        description: `Contactez ${hotelName} au ${phoneNumber}`,
      });
    }
  };

  const handleEmailContact = () => {
    const emailAddress = `contact@${hotelName.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`;
    
    try {
      // Ouvrir le client email par défaut
      window.location.href = `mailto:${emailAddress}?subject=Demande d'information - ${hotelName}&body=Bonjour,%0D%0A%0D%0AJe souhaiterais obtenir des informations concernant votre établissement.%0D%0A%0D%0ACordialement`;
      
      toast({
        title: "Client email ouvert",
        description: `Email préparé pour ${emailAddress}`,
      });
    } catch (error) {
      toast({
        title: "Adresse email",
        description: `Contactez ${hotelName} à ${emailAddress}`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800] flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            Contacter {hotelName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Options de contact rapide */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={handleDirectCall}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              <Phone className="w-4 h-4 mr-2" />
              Appeler
            </Button>
            <Button
              onClick={handleEmailContact}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>

          {/* Formulaire de contact */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-gray-300">
                Nom complet *
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0] focus:border-[#F6B800]"
                placeholder="Votre nom"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-gray-300">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0] focus:border-[#F6B800]"
                placeholder="votre@email.com"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-300">
                Téléphone
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0] focus:border-[#F6B800]"
                placeholder="+225 XX XX XX XX"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="message" className="text-gray-300">
                Message *
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0] min-h-[100px] focus:border-[#F6B800]"
                placeholder="Votre message à l'établissement..."
                disabled={isSubmitting}
              />
            </div>

            <div className="text-xs text-gray-400">
              * Au moins un moyen de contact (email ou téléphone) est requis
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90 disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 mr-2 border-2 border-[#121212] border-t-transparent rounded-full animate-spin" />
                    Envoi...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;
