
import { Hotel } from '@/types/hotel';
import { mockHotels } from '@/data/mockData';

class EstablishmentService {
  private establishments: Hotel[] = [...mockHotels];

  // Récupérer tous les établissements
  getAllEstablishments(): Hotel[] {
    return this.establishments;
  }

  // Récupérer un établissement par ID
  getEstablishmentById(id: string): Hotel | undefined {
    return this.establishments.find(hotel => hotel.id === id);
  }

  // Ajouter un nouvel établissement
  addEstablishment(hotel: Omit<Hotel, 'id'>): Hotel {
    const newHotel: Hotel = {
      ...hotel,
      id: Date.now().toString()
    };
    this.establishments.push(newHotel);
    this.saveToLocalStorage();
    return newHotel;
  }

  // Modifier un établissement existant
  updateEstablishment(id: string, updates: Partial<Hotel>): Hotel | null {
    const index = this.establishments.findIndex(hotel => hotel.id === id);
    if (index === -1) return null;

    this.establishments[index] = { ...this.establishments[index], ...updates };
    this.saveToLocalStorage();
    return this.establishments[index];
  }

  // Supprimer un établissement
  deleteEstablishment(id: string): boolean {
    const index = this.establishments.findIndex(hotel => hotel.id === id);
    if (index === -1) return false;

    this.establishments.splice(index, 1);
    this.saveToLocalStorage();
    return true;
  }

  // Sauvegarder dans le localStorage
  private saveToLocalStorage(): void {
    try {
      localStorage.setItem('wotro_establishments', JSON.stringify(this.establishments));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  }

  // Charger depuis le localStorage
  loadFromLocalStorage(): void {
    try {
      const saved = localStorage.getItem('wotro_establishments');
      if (saved) {
        this.establishments = JSON.parse(saved);
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    }
  }

  // Réinitialiser aux données par défaut
  resetToDefault(): void {
    this.establishments = [...mockHotels];
    this.saveToLocalStorage();
  }
}

export const establishmentService = new EstablishmentService();
