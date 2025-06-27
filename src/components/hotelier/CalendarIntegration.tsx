import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Calendar, Download, Upload, RefreshCw, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';

interface CalendarConnection {
  id: string;
  platform: string;
  email: string;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  lastSync: string;
  bookingsCount: number;
  icon: string;
}

interface ExternalBooking {
  id: string;
  platform: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  amount: number;
}

const CalendarIntegration = () => {
  const [connections, setConnections] = useState<CalendarConnection[]>([
    {
      id: '1',
      platform: 'Google Calendar',
      email: 'hotel****@gmail.com',
      status: 'connected',
      lastSync: '2024-01-15 14:30',
      bookingsCount: 12,
      icon: '📅'
    },
    {
      id: '2',
      platform: 'Outlook Calendar',
      email: 'hotel****@outlook.com',
      status: 'disconnected',
      lastSync: 'Jamais',
      bookingsCount: 0,
      icon: '📆'
    },
    {
      id: '3',
      platform: 'Booking.com',
      email: 'partenaire****@booking.com',
      status: 'connected',
      lastSync: '2024-01-15 13:45',
      bookingsCount: 8,
      icon: '🏨'
    },
    {
      id: '4',
      platform: 'Airbnb',
      email: 'host****@airbnb.com',
      status: 'syncing',
      lastSync: '2024-01-15 14:00',
      bookingsCount: 5,
      icon: '🏠'
    }
  ]);

  const [externalBookings, setExternalBookings] = useState<ExternalBooking[]>([
    {
      id: '1',
      platform: 'Booking.com',
      guestName: 'Client externe #1',
      checkIn: '2024-01-16',
      checkOut: '2024-01-17',
      status: 'confirmed',
      amount: 85000
    },
    {
      id: '2',
      platform: 'Airbnb',
      guestName: 'Client externe #2',
      checkIn: '2024-01-18',
      checkOut: '2024-01-19',
      status: 'pending',
      amount: 65000
    },
    {
      id: '3',
      platform: 'Google Calendar',
      guestName: 'Maintenance programmée',
      checkIn: '2024-01-20',
      checkOut: '2024-01-20',
      status: 'confirmed',
      amount: 0
    }
  ]);

  const [syncSettings, setSyncSettings] = useState({
    autoSync: true,
    syncInterval: 15, // minutes
    syncBookings: true,
    syncPricing: true,
    syncAvailability: true,
    notifications: true,
    conflictResolution: 'manual'
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-500';
      case 'disconnected': return 'bg-gray-500';
      case 'syncing': return 'bg-blue-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'connected': return 'Connecté';
      case 'disconnected': return 'Déconnecté';
      case 'syncing': return 'Synchronisation...';
      case 'error': return 'Erreur';
      default: return 'Inconnu';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return <CheckCircle className="w-4 h-4" />;
      case 'disconnected': return <AlertCircle className="w-4 h-4" />;
      case 'syncing': return <RefreshCw className="w-4 h-4 animate-spin" />;
      case 'error': return <AlertCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getBookingStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-400';
      case 'pending': return 'text-orange-400';
      case 'cancelled': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const toggleConnection = (connectionId: string) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.id === connectionId 
          ? { 
              ...conn, 
              status: conn.status === 'connected' ? 'disconnected' : 'connected',
              lastSync: conn.status === 'disconnected' ? new Date().toLocaleString('fr-FR') : conn.lastSync
            }
          : conn
      )
    );
  };

  const syncNow = (connectionId: string) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.id === connectionId 
          ? { ...conn, status: 'syncing' }
          : conn
      )
    );

    // Simuler la synchronisation
    setTimeout(() => {
      setConnections(prev => 
        prev.map(conn => 
          conn.id === connectionId 
            ? { 
                ...conn, 
                status: 'connected',
                lastSync: new Date().toLocaleString('fr-FR'),
                bookingsCount: conn.bookingsCount + Math.floor(Math.random() * 3)
              }
            : conn
        )
      );
    }, 2000);
  };

  const exportCalendar = () => {
    const calendarData = {
      hotels: ['Villa Prestige Cocody', 'Relax Inn Plateau'],
      bookings: externalBookings.length,
      period: '2024-01-01 à 2024-12-31',
      format: 'iCal (.ics)'
    };
    
    alert(`Export du calendrier:\n${JSON.stringify(calendarData, null, 2)}`);
  };

  const importCalendar = () => {
    alert('Fonction d\'import ouverte. Sélectionnez votre fichier .ics');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#F6B800]">Intégration Calendriers</h2>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            onClick={importCalendar}
            className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
          >
            <Upload className="w-4 h-4 mr-2" />
            Importer
          </Button>
          <Button
            onClick={exportCalendar}
            className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Connexions Actives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {connections.map((connection) => (
                <div key={connection.id} className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{connection.icon}</span>
                      <div>
                        <h4 className="font-semibold text-[#FFF8F0]">{connection.platform}</h4>
                        <p className="text-sm text-gray-400">{connection.email}</p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(connection.status)} text-white`}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(connection.status)}
                        <span>{getStatusText(connection.status)}</span>
                      </div>
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-400">Dernière sync:</span>
                      <p className="text-[#FFF8F0]">{connection.lastSync}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Réservations:</span>
                      <p className="text-[#F6B800] font-semibold">{connection.bookingsCount}</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => syncNow(connection.id)}
                      disabled={connection.status === 'syncing'}
                      className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                    >
                      <RefreshCw className={`w-4 h-4 mr-1 ${connection.status === 'syncing' ? 'animate-spin' : ''}`} />
                      Sync
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => toggleConnection(connection.id)}
                      className={`${
                        connection.status === 'connected'
                          ? 'bg-red-600 hover:bg-red-700'
                          : 'bg-green-600 hover:bg-green-700'
                      } text-white`}
                    >
                      {connection.status === 'connected' ? 'Déconnecter' : 'Connecter'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-600"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Paramètres de Synchronisation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-[#FFF8F0] mb-3">Synchronisation automatique</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Activer la sync auto</span>
                    <Switch
                      checked={syncSettings.autoSync}
                      onCheckedChange={(checked) => 
                        setSyncSettings(prev => ({ ...prev, autoSync: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Synchroniser les prix</span>
                    <Switch
                      checked={syncSettings.syncPricing}
                      onCheckedChange={(checked) => 
                        setSyncSettings(prev => ({ ...prev, syncPricing: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Synchroniser les disponibilités</span>
                    <Switch
                      checked={syncSettings.syncAvailability}
                      onCheckedChange={(checked) => 
                        setSyncSettings(prev => ({ ...prev, syncAvailability: checked }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#FFF8F0] mb-3">Intervalle de synchronisation</h4>
                <select 
                  value={syncSettings.syncInterval}
                  onChange={(e) => setSyncSettings(prev => ({ ...prev, syncInterval: parseInt(e.target.value) }))}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0]"
                >
                  <option value={5}>Toutes les 5 minutes</option>
                  <option value={15}>Toutes les 15 minutes</option>
                  <option value={30}>Toutes les 30 minutes</option>
                  <option value={60}>Toutes les heures</option>
                </select>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#FFF8F0] mb-3">Résolution des conflits</h4>
                <select 
                  value={syncSettings.conflictResolution}
                  onChange={(e) => setSyncSettings(prev => ({ ...prev, conflictResolution: e.target.value }))}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0]"
                >
                  <option value="manual">Résolution manuelle</option>
                  <option value="local">Priorité locale</option>
                  <option value="remote">Priorité externe</option>
                  <option value="recent">Plus récent gagne</option>
                </select>
              </div>

              <Button className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                Sauvegarder les paramètres
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Réservations Externes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {externalBookings.map((booking) => (
              <div key={booking.id} className="p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h4 className="font-semibold text-[#FFF8F0]">{booking.guestName}</h4>
                      <p className="text-sm text-gray-400">via {booking.platform}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-400">
                        {new Date(booking.checkIn).toLocaleDateString('fr-FR')} - {new Date(booking.checkOut).toLocaleDateString('fr-FR')}
                      </p>
                      {booking.amount > 0 && (
                        <p className="text-[#F6B800] font-semibold">{booking.amount.toLocaleString()} FCFA</p>
                      )}
                    </div>
                  </div>
                  <Badge className={getBookingStatusColor(booking.status)}>
                    {booking.status === 'confirmed' ? 'Confirmé' : 
                     booking.status === 'pending' ? 'En attente' : 'Annulé'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalendarIntegration;
