
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TermsOfService = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Conditions d'utilisation</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] text-2xl">
              Conditions d'utilisation - Wotro de Babi
            </CardTitle>
            <p className="text-gray-400">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">1. Acceptation des conditions</h2>
              <p className="text-gray-300">
                En utilisant Wotro de Babi, vous acceptez ces conditions d'utilisation. 
                Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">2. Description du service</h2>
              <p className="text-gray-300">
                Wotro de Babi est une plateforme de réservation d'établissements hôteliers 
                spécialisés dans l'accueil discret des couples en Côte d'Ivoire. 
                Nous mettons en relation les utilisateurs avec des établissements partenaires.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">3. Conditions d'utilisation</h2>
              <div className="space-y-3 text-gray-300">
                <p>• Vous devez être âgé d'au moins 18 ans pour utiliser ce service</p>
                <p>• Vous devez fournir des informations exactes lors de la réservation</p>
                <p>• Vous êtes responsable de maintenir la confidentialité de votre compte</p>
                <p>• L'utilisation du service doit respecter les lois ivoiriennes</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">4. Réservations et paiements</h2>
              <div className="space-y-3 text-gray-300">
                <p>• Les réservations sont confirmées sous réserve de disponibilité</p>
                <p>• Les tarifs affichés sont en francs CFA et incluent toutes les taxes</p>
                <p>• Le paiement peut être effectué en ligne ou directement à l'établissement</p>
                <p>• Les conditions d'annulation varient selon l'établissement</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">5. Confidentialité et discrétion</h2>
              <p className="text-gray-300">
                Nous nous engageons à protéger votre vie privée. Vos données personnelles 
                sont traitées conformément à notre politique de confidentialité. 
                Le mode discret permet de ne conserver aucune trace de vos activités.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">6. Responsabilités</h2>
              <div className="space-y-3 text-gray-300">
                <p>• Wotro de Babi agit comme intermédiaire entre vous et les établissements</p>
                <p>• Nous ne sommes pas responsables des services fournis par les établissements</p>
                <p>• Vous êtes responsable de votre comportement dans les établissements</p>
                <p>• Tout dommage causé aux établissements est à votre charge</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">7. Interdictions</h2>
              <div className="space-y-3 text-gray-300">
                <p>• Utilisation à des fins illégales ou immorales</p>
                <p>• Perturbation du service ou des autres utilisateurs</p>
                <p>• Diffusion de contenus inappropriés ou offensants</p>
                <p>• Tentative d'accès non autorisé aux systèmes</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">8. Modification des conditions</h2>
              <p className="text-gray-300">
                Nous nous réservons le droit de modifier ces conditions à tout moment. 
                Les modifications seront communiquées via notre plateforme et entreront 
                en vigueur immédiatement après publication.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">9. Résiliation</h2>
              <p className="text-gray-300">
                Nous pouvons suspendre ou résilier votre accès au service en cas de 
                violation de ces conditions. Vous pouvez également cesser d'utiliser 
                le service à tout moment.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">10. Contact</h2>
              <p className="text-gray-300">
                Pour toute question concernant ces conditions d'utilisation, 
                contactez-nous à : contact@wotrodebabi.ci
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TermsOfService;
