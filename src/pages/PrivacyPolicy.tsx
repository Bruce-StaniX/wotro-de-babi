
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const PrivacyPolicy = () => {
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
          <h1 className="text-xl font-bold">Politique de confidentialité</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] text-2xl flex items-center">
              <Shield className="w-6 h-6 mr-2" />
              Politique de confidentialité - Wotro de Babi
            </CardTitle>
            <p className="text-gray-400">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3 flex items-center">
                <Lock className="w-5 h-5 mr-2" />
                1. Engagement de confidentialité
              </h2>
              <p className="text-gray-300">
                Wotro de Babi s'engage à protéger votre vie privée et à respecter la confidentialité 
                de vos informations personnelles. Cette politique explique comment nous collectons, 
                utilisons et protégeons vos données.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3 flex items-center">
                <Database className="w-5 h-5 mr-2" />
                2. Données collectées
              </h2>
              <div className="space-y-3 text-gray-300">
                <h3 className="font-semibold">Données nécessaires au service :</h3>
                <p>• Nom et prénom (pour la réservation)</p>
                <p>• Numéro de téléphone (pour la confirmation)</p>
                <p>• Adresse email (pour les notifications)</p>
                <p>• Préférences de réservation</p>
                
                <h3 className="font-semibold mt-4">Données techniques :</h3>
                <p>• Adresse IP (pour la sécurité)</p>
                <p>• Données de navigation (pour l'amélioration du service)</p>
                <p>• Cookies techniques (pour le fonctionnement du site)</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3 flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                3. Mode discret
              </h2>
              <div className="bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-300 mb-3">
                  <strong>Fonctionnalité unique :</strong> En mode discret, nous :
                </p>
                <div className="space-y-2 text-gray-300">
                  <p>• Ne conservons aucun historique de recherche</p>
                  <p>• Supprimons automatiquement les données de session</p>
                  <p>• Ne créons aucun profil utilisateur persistant</p>
                  <p>• Chiffrons toutes les communications</p>
                  <p>• Ne partageons aucune donnée avec des tiers</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">4. Utilisation des données</h2>
              <div className="space-y-3 text-gray-300">
                <p>Vos données sont utilisées uniquement pour :</p>
                <p>• Traiter vos réservations</p>
                <p>• Vous contacter concernant votre réservation</p>
                <p>• Améliorer notre service</p>
                <p>• Assurer la sécurité de la plateforme</p>
                <p>• Respecter nos obligations légales</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">5. Partage des données</h2>
              <div className="space-y-3 text-gray-300">
                <p><strong>Nous ne vendons jamais vos données.</strong></p>
                <p>Partage limité uniquement avec :</p>
                <p>• Les établissements partenaires (nom pour la réservation uniquement)</p>
                <p>• Les prestataires de paiement (données de transaction sécurisées)</p>
                <p>• Les autorités légales (si requis par la loi)</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">6. Sécurité des données</h2>
              <div className="space-y-3 text-gray-300">
                <p>Mesures de protection :</p>
                <p>• Chiffrement SSL/TLS pour toutes les communications</p>
                <p>• Stockage sécurisé avec chiffrement</p>
                <p>• Accès restreint aux données personnelles</p>
                <p>• Surveillance continue des systèmes</p>
                <p>• Audits de sécurité réguliers</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">7. Vos droits</h2>
              <div className="space-y-3 text-gray-300">
                <p>Vous avez le droit de :</p>
                <p>• Accéder à vos données personnelles</p>
                <p>• Corriger vos informations</p>
                <p>• Supprimer votre compte</p>
                <p>• Vous opposer au traitement de vos données</p>
                <p>• Exporter vos données</p>
                <p>• Déposer une plainte auprès des autorités compétentes</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">8. Cookies</h2>
              <div className="space-y-3 text-gray-300">
                <p>Nous utilisons des cookies pour :</p>
                <p>• Maintenir votre session</p>
                <p>• Mémoriser vos préférences</p>
                <p>• Améliorer votre expérience</p>
                <p>• Assurer la sécurité du site</p>
                <p className="text-sm text-gray-400">
                  Vous pouvez désactiver les cookies dans votre navigateur, 
                  mais certaines fonctionnalités pourraient ne plus fonctionner.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">9. Conservation des données</h2>
              <div className="space-y-3 text-gray-300">
                <p>• Données de réservation : 2 ans après la dernière réservation</p>
                <p>• Données de communication : 1 an</p>
                <p>• Données techniques : 6 mois</p>
                <p>• Mode discret : Suppression immédiate après la session</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">10. Contact</h2>
              <div className="space-y-3 text-gray-300">
                <p>Pour toute question concernant vos données personnelles :</p>
                <p><strong>Email :</strong> privacy@wotrodebabi.ci</p>
                <p><strong>Téléphone :</strong> +225 XX XX XX XX</p>
                <p><strong>Adresse :</strong> Abidjan, Côte d'Ivoire</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F6B800] mb-3">11. Modifications</h2>
              <p className="text-gray-300">
                Cette politique peut être modifiée. Nous vous informerons 
                de tout changement important via email ou notification sur le site.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
