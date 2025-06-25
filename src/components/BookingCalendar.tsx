
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BookingSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  price: number;
  type: 'hour' | 'night';
}

interface BookingCalendarProps {
  hotelId: string;
  onSlotSelect: (slot: BookingSlot) => void;
  selectedSlot?: BookingSlot;
}

const BookingCalendar = ({ hotelId, onSlotSelect, selectedSlot }: BookingCalendarProps) => {
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  // Simuler la récupération des créneaux disponibles
  useEffect(() => {
    const fetchAvailableSlots = async () => {
      setLoading(true);
      // Simulation d'un appel API pour récupérer les créneaux
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockSlots: BookingSlot[] = [
        { id: '1', date: selectedDate, time: '14:00', available: true, price: 15000, type: 'hour' },
        { id: '2', date: selectedDate, time: '16:00', available: true, price: 15000, type: 'hour' },
        { id: '3', date: selectedDate, time: '18:00', available: false, price: 15000, type: 'hour' },
        { id: '4', date: selectedDate, time: '20:00', available: true, price: 25000, type: 'night' },
      ];
      
      setAvailableSlots(mockSlots);
      setLoading(false);
    };

    fetchAvailableSlots();
  }, [selectedDate, hotelId]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
  };

  const handleSlotSelect = (slot: BookingSlot) => {
    if (slot.available) {
      onSlotSelect(slot);
    }
  };

  const isToday = (date: string) => {
    return date === new Date().toISOString().split('T')[0];
  };

  const isSelected = (slot: BookingSlot) => {
    return selectedSlot?.id === slot.id;
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Disponibilités en temps réel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label htmlFor="date-select" className="block text-sm font-medium text-[#FFF8F0] mb-2">
            Sélectionner une date
          </label>
          <input
            id="date-select"
            type="date"
            value={selectedDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-[#FFF8F0]"
          />
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F6B800] mx-auto"></div>
            <p className="text-gray-400 mt-2">Chargement des créneaux...</p>
          </div>
        ) : (
          <div className="space-y-3">
            <h4 className="font-semibold text-[#FFF8F0]">
              Créneaux disponibles {isToday(selectedDate) ? "aujourd'hui" : `le ${new Date(selectedDate).toLocaleDateString('fr-FR')}`}
            </h4>
            
            {availableSlots.length === 0 ? (
              <p className="text-gray-400 text-center py-4">
                Aucun créneau disponible pour cette date
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {availableSlots.map((slot) => (
                  <div
                    key={slot.id}
                    onClick={() => handleSlotSelect(slot)}
                    className={`
                      p-3 rounded-lg border cursor-pointer transition-all
                      ${slot.available 
                        ? (isSelected(slot) 
                          ? 'border-[#F6B800] bg-[#F6B800]/10' 
                          : 'border-gray-600 hover:border-[#F6B800]/50 bg-gray-700/50')
                        : 'border-gray-700 bg-gray-800/50 cursor-not-allowed opacity-50'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="font-medium text-[#FFF8F0]">{slot.time}</p>
                          <p className="text-sm text-gray-400">
                            {slot.type === 'hour' ? 'À l\'heure' : 'Nuit complète'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-[#F6B800]">
                          {slot.price.toLocaleString()} FCFA
                        </span>
                        {slot.available ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )}
                      </div>
                    </div>
                    
                    {!slot.available && (
                      <Badge variant="outline" className="mt-2 border-red-400 text-red-400">
                        Indisponible
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BookingCalendar;
