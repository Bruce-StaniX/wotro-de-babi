import { useState } from 'react';
import { Search, MapPin, Star, Shield, Users, Bed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Hotel {
  id: string;
  name: string;
  commune: string;
  pricePerHour: number;
  pricePerNight: number;
  rating: number;
  certified: boolean;
  image: string;
  amenities: string[];
  discretion: 'high' | 'medium' | 'low';
}

const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Hôtel Cocody Zen',
    commune: 'Cocody',
    pricePerHour: 5000,
    pricePerNight: 25000,
    rating: 4.5,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Parking discret'],
    discretion: 'high'
  },
  {
    id: '2',
    name: 'Motel Plateau Privé',
    commune: 'Plateau',
    pricePerHour: 3500,
    pricePerNight: 18000,
    rating: 4.2,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Room service'],
    discretion: 'medium'
  },
  {
    id: '3',
    name: 'Villa Marcory',
    commune: 'Marcory',
    pricePerHour: 4000,
    pricePerNight: 20000,
    rating: 4.0,
    certified: false,
    image: '/placeholder.svg',
    amenities: ['Parking', 'Climatisation'],
    discretion: 'high'
  }
];

const Index = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [discreteMode, setDiscreteMode] = useState(false);
  const [filteredHotels, setFilteredHotels] = useState(mockHotels);

  const communes = [
    'Cocody', 'Plateau', 'Marcory', 'Yopougon', 'Adjamé',
    'Abobo', 'Attécoubé', 'Koumassi', 'Treichville', 'Port-Bouët',
    'Anyama', 'Bingerville', 'Bassam', 'Songon', 'Jacqueville',
    'Dabou', 'Bonoua', 'Azaguié', 'Assinie', 'Alépé'
  ];

  const toggleDiscreteMode = () => {
    if (!discreteMode) {
      // Activer le mode discret
      localStorage.setItem('wotro_discrete_mode', 'true');
      setDiscreteMode(true);
    } else {
      // Désactiver le mode discret et effacer l'historique
      localStorage.removeItem('wotro_discrete_mode');
      localStorage.removeItem('wotro_search_history');
      localStorage.removeItem('wotro_viewed_hotels');
      setDiscreteMode(false);
    }
  };

  const handleSearch = (term: string, commune: string) => {
    let filtered = mockHotels;
    
    if (term) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(term.toLowerCase()) ||
        hotel.commune.toLowerCase().includes(term.toLowerCase())
      );
    }
    
    if (commune) {
      filtered = filtered.filter(hotel => hotel.commune === commune);
    }
    
    setFilteredHotels(filtered);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#F6B800]">Wotro de Babi</h1>
          <Button
            onClick={toggleDiscreteMode}
            variant={discreteMode ? "default" : "outline"}
            className={`${
              discreteMode 
                ? 'bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90' 
                : 'border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]'
            }`}
          >
            <Users className="w-4 h-4 mr-2" />
            Mode Couple {discreteMode ? 'ON' : 'OFF'}
          </Button>
        </div>
      </header>

      {/* Search Section */}
      <section className="px-4 py-6 bg-gradient-to-b from-[#121212] to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Trouvez votre lieu discret</h2>
            <p className="text-gray-300">Réservation simple et confidentielle en Côte d'Ivoire</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            <div className="flex-1">
              <Input
                placeholder="Rechercher un établissement..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  handleSearch(e.target.value, selectedCommune);
                }}
                className="bg-gray-800 border-gray-700 text-[#FFF8F0] placeholder-gray-400"
              />
            </div>
            <select
              value={selectedCommune}
              onChange={(e) => {
                setSelectedCommune(e.target.value);
                handleSearch(searchTerm, e.target.value);
              }}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-[#FFF8F0]"
            >
              <option value="">Toutes les communes</option>
              {communes.map(commune => (
                <option key={commune} value={commune}>{commune}</option>
              ))}
            </select>
            <Button className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90">
              <Search className="w-4 h-4 mr-2" />
              Rechercher
            </Button>
          </div>
        </div>
      </section>

      {/* Hotels Grid */}
      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHotels.map((hotel) => (
              <Card key={hotel.id} className="bg-gray-800 border-gray-700 hover:border-[#F6B800] transition-colors">
                <CardHeader className="pb-3">
                  <div className="aspect-video bg-gray-700 rounded-lg mb-3 flex items-center justify-center">
                    <Bed className="w-8 h-8 text-gray-500" />
                  </div>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-[#FFF8F0] text-lg">{hotel.name}</CardTitle>
                    {hotel.certified && (
                      <Badge className="bg-[#F6B800] text-[#121212]">
                        <Shield className="w-3 h-3 mr-1" />
                        Certifié
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      {hotel.commune}
                    </div>
                    
                    <div className="flex items-center text-gray-300">
                      <Star className="w-4 h-4 mr-2 text-[#F6B800]" />
                      {hotel.rating}/5
                    </div>
                    
                    <div className="text-sm text-gray-400">
                      <div>Heure: {hotel.pricePerHour.toLocaleString()} FCFA</div>
                      <div>Nuit: {hotel.pricePerNight.toLocaleString()} FCFA</div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {hotel.amenities.slice(0, 2).map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs border-gray-600 text-gray-300">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button 
                      className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                      onClick={() => console.log('Voir détails:', hotel.id)}
                    >
                      Voir détails
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredHotels.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">Aucun établissement trouvé</p>
              <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 px-4 py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-[#F6B800] font-bold text-lg mb-2">Wotro de Babi</h3>
          <p className="text-gray-400 text-sm">Votre confidentialité, notre priorité</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
