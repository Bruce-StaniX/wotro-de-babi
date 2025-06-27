
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Ban, CheckCircle, AlertTriangle } from 'lucide-react';

const AvailabilityCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availabilityStatus, setAvailabilityStatus] = useState<Record<string, 'available' | 'blocked' | 'maintenance' | 'booked'>>({
    '2024-01-15-14': 'booked',
    '2024-01-15-16': 'available',
    '2024-01-15-18': 'blocked',
    '2024-01-16-10': 'maintenance',
    '2024-01-16-14': 'available'
  });

  const timeSlots = [
    '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'
  ];

  const toggleAvailability = (dateTime: string) => {
    const currentStatus = availabilityStatus[dateTime] || 'available';
    const nextStatus = currentStatus === 'available' ? 'blocked' : 
                      currentStatus === 'blocked' ? 'maintenance' : 'available';
    
    setAvailabilityStatus(prev => ({
      ...prev,
      [dateTime]: nextStatus
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'blocked': return 'bg-red-500';
      case 'maintenance': return 'bg-orange-500';
      case 'booked': return 'bg-blue-500';
      default: return 'bg-green-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="w-4 h-4" />;
      case 'blocked': return <Ban className="w-4 h-4" />;
      case 'maintenance': return <AlertTriangle className="w-4 h-4" />;
      case 'booked': return <Clock className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Gestion des Disponibilités
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#FFF8F0] mb-4">Créneaux du 15 Janvier</h3>
              <div className="space-y-3">
                {timeSlots.map((time) => {
                  const dateTime = `2024-01-15-${time.split(':')[0]}`;
                  const status = availabilityStatus[dateTime] || 'available';
                  
                  return (
                    <div key={time} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-[#FFF8F0] font-medium">{time}</span>
                        <Badge className={`${getStatusColor(status)} text-white`}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(status)}
                            <span className="capitalize">{status}</span>
                          </div>
                        </Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAvailability(dateTime)}
                        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                      >
                        Modifier
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#FFF8F0] mb-4">Actions Rapides</h3>
              <div className="space-y-3">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Ouvrir toute la journée
                </Button>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Fermer toute la journée
                </Button>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Programmer maintenance
                </Button>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Copier sur autres jours
                </Button>
              </div>

              <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                <h4 className="text-sm font-semibold text-[#F6B800] mb-2">Légende</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300">Disponible</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-300">Réservé</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300">Bloqué</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-gray-300">Maintenance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AvailabilityCalendar;
