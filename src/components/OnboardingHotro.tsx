
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface OnboardingHotroProps {
  onComplete: () => void;
}

export default function OnboardingHotro({ onComplete }: OnboardingHotroProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Bienvenue sur Hotro de Babi",
      text: "Trouvez votre lieu discret en toute confidentialité.",
      button: "Découvrir les lieux disponibles"
    },
    {
      title: "100% confidentiel",
      text: "Navigation privée, aucune donnée sauvegardée sans votre accord.",
      button: "Suivant"
    },
    {
      title: "Réservation rapide et discrète",
      text: "Choisissez, réservez et profitez en toute sérénité.",
      button: "Continuer"
    },
    {
      title: "Commencer l'exploration",
      text: "Prêt(e) à découvrir nos lieux disponibles ?",
      button: "Voir les lieux"
    }
  ];

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(); // Call the completion callback instead of direct redirect
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.4 }}
        className="max-w-xl text-center space-y-6"
      >
        <h1 className="text-3xl font-light">{steps[step].title}</h1>
        <p className="text-lg text-gray-300">{steps[step].text}</p>
        <div className="pt-4">
          <Button onClick={nextStep} className="px-6 py-2 rounded-full text-black bg-white hover:bg-gray-200">
            {steps[step].button}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
