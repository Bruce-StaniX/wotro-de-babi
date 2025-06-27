
import CryptoJS from 'crypto-js';

const ADMIN_CODE_KEY = 'wotro_admin_code';
const DEFAULT_CODE = '123456';

// Clé de chiffrement dérivée de l'empreinte du navigateur
const getEncryptionKey = (): string => {
  const fingerprint = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    navigator.platform
  ].join('|');
  
  return CryptoJS.SHA256(fingerprint).toString();
};

export const adminCodeService = {
  // Obtenir le code d'accès actuel
  getCurrentCode(): string {
    try {
      const encryptedCode = localStorage.getItem(ADMIN_CODE_KEY);
      if (!encryptedCode) {
        return DEFAULT_CODE;
      }
      
      const bytes = CryptoJS.AES.decrypt(encryptedCode, getEncryptionKey());
      const decryptedCode = bytes.toString(CryptoJS.enc.Utf8);
      
      // Vérifier que le code déchiffré est valide
      if (decryptedCode && decryptedCode.length === 6 && /^\d{6}$/.test(decryptedCode)) {
        return decryptedCode;
      } else {
        return DEFAULT_CODE;
      }
    } catch (error) {
      console.error('Erreur lors de la récupération du code admin:', error);
      return DEFAULT_CODE;
    }
  },

  // Définir un nouveau code d'accès
  setCode(newCode: string): boolean {
    try {
      // Valider le format du code
      if (!newCode || newCode.length !== 6 || !/^\d{6}$/.test(newCode)) {
        return false;
      }

      const encryptedCode = CryptoJS.AES.encrypt(newCode, getEncryptionKey()).toString();
      localStorage.setItem(ADMIN_CODE_KEY, encryptedCode);
      return true;
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du code admin:', error);
      return false;
    }
  },

  // Réinitialiser au code par défaut
  resetToDefault(): boolean {
    try {
      localStorage.removeItem(ADMIN_CODE_KEY);
      return true;
    } catch (error) {
      console.error('Erreur lors de la réinitialisation du code admin:', error);
      return false;
    }
  },

  // Vérifier si un code personnalisé est défini
  hasCustomCode(): boolean {
    return localStorage.getItem(ADMIN_CODE_KEY) !== null;
  }
};
