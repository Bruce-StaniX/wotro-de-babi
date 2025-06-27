
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Bell, MessageSquare, Calendar, AlertTriangle, DollarSign, Users } from 'lucide-react';

interface Notification {
  id: string;
  type: 'booking' | 'message' | 'maintenance' | 'payment' | 'system';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
}

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'booking',
      title: 'Nouvelle réservation',
      description: 'Réservation confirmée pour Villa Prestige - 15/01 à 14h',
      timestamp: '5 min',
      read: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'message',
      title: 'Nouveau message client',
      description: 'Client anonyme #4532 a envoyé un message',
      timestamp: '12 min',
      read: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'maintenance',
      title: 'Maintenance programmée',
      description: 'Nettoyage chambre 205 prévu à 16h aujourd\'hui',
      timestamp: '1h',
      read: true,
      priority: 'medium'
    },
    {
      id: '4',
      type: 'payment',
      title: 'Paiement reçu',
      description: 'Paiement de 75 000 FCFA confirmé',
      timestamp: '2h',
      read: true,
      priority: 'low'
    }
  ]);

  const [settings, setSettings] = useState({
    bookingNotifications: true,
    messageNotifications: true,
    maintenanceReminders: true,
    paymentAlerts: true,
    systemUpdates: false,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="w-5 h-5 text-green-400" />;
      case 'message': return <MessageSquare className="w-5 h-5 text-blue-400" />;
      case 'maintenance': return <AlertTriangle className="w-5 h-5 text-orange-400" />;
      case 'payment': return <DollarSign className="w-5 h-5 text-yellow-400" />;
      case 'system': return <Users className="w-5 h-5 text-purple-400" />;
      default: return <Bell className="w-5 h-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-orange-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Bell className="w-6 h-6 text-[#F6B800]" />
          <h2 className="text-2xl font-bold text-[#F6B800]">Centre de Notifications</h2>
          {unreadCount > 0 && (
            <Badge className="bg-red-500 text-white">
              {unreadCount} non lues
            </Badge>
          )}
        </div>
        <Button
          variant="outline"
          onClick={markAllAsRead}
          className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
        >
          Tout marquer comme lu
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Notifications Récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 rounded-lg border-l-4 ${getPriorityColor(notification.priority)} ${
                    notification.read ? 'bg-gray-700/50' : 'bg-gray-700'
                  } cursor-pointer transition-colors hover:bg-gray-600`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <h4 className={`font-semibold ${notification.read ? 'text-gray-300' : 'text-[#FFF8F0]'}`}>
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-400 mt-1">
                          {notification.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <span className="text-xs text-gray-500">{notification.timestamp}</span>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-[#F6B800] rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Paramètres de Notification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-[#FFF8F0] mb-3">Types de notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Nouvelles réservations</span>
                    <Switch
                      checked={settings.bookingNotifications}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, bookingNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Messages clients</span>
                    <Switch
                      checked={settings.messageNotifications}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, messageNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Rappels maintenance</span>
                    <Switch
                      checked={settings.maintenanceReminders}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, maintenanceReminders: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Alertes paiement</span>
                    <Switch
                      checked={settings.paymentAlerts}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, paymentAlerts: checked }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#FFF8F0] mb-3">Canaux de notification</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Notifications email</span>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, emailNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Notifications SMS</span>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, smsNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Notifications push</span>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({ ...prev, pushNotifications: checked }))
                      }
                    />
                  </div>
                </div>
              </div>

              <Button className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                Sauvegarder les paramètres
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotificationCenter;
