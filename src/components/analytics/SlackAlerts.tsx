
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useAnalytics } from './AnalyticsProvider';
import { AlertTriangle, CheckCircle, Settings, MessageSquare, Bell } from 'lucide-react';
import { toast } from 'sonner';

interface SlackAlert {
  id: string;
  type: 'performance' | 'error' | 'business';
  threshold: number;
  enabled: boolean;
  lastTriggered?: string;
  triggerCount: number;
}

interface SlackConfig {
  webhookUrl: string;
  channel: string;
  enabled: boolean;
}

export const SlackAlerts: React.FC = () => {
  const { getMetrics } = useAnalytics();
  const [config, setConfig] = useState<SlackConfig>({
    webhookUrl: localStorage.getItem('slack_webhook') || '',
    channel: '#alerts',
    enabled: false
  });

  const [alerts, setAlerts] = useState<SlackAlert[]>([
    {
      id: '1',
      type: 'performance',
      threshold: 500,
      enabled: true,
      triggerCount: 0
    },
    {
      id: '2',
      type: 'error',
      threshold: 0.2,
      enabled: true,
      triggerCount: 0
    },
    {
      id: '3',
      type: 'business',
      threshold: 8,
      enabled: true,
      triggerCount: 0
    }
  ]);

  const [recentAlerts, setRecentAlerts] = useState<string[]>([]);

  // Simulation d'envoi vers Slack
  const sendSlackAlert = async (message: string, type: string) => {
    if (!config.enabled || !config.webhookUrl) {
      console.log('🔕 Slack alerts disabled or no webhook configured');
      return;
    }

    const slackPayload = {
      channel: config.channel,
      username: 'Wotro Analytics Bot',
      icon_emoji: ':warning:',
      attachments: [
        {
          color: type === 'error' ? 'danger' : type === 'performance' ? 'warning' : 'good',
          fields: [
            {
              title: `🚨 ${type.toUpperCase()} Alert`,
              value: message,
              short: false
            },
            {
              title: 'Timestamp',
              value: new Date().toLocaleString(),
              short: true
            },
            {
              title: 'Environment',
              value: 'Production',
              short: true
            }
          ]
        }
      ]
    };

    try {
      // Simulation de l'envoi
      console.log('📤 Sending Slack alert:', slackPayload);
      
      // En production, on ferait un vrai appel à l'API Slack
      // await fetch(config.webhookUrl, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(slackPayload)
      // });

      const alertMessage = `${type.toUpperCase()}: ${message}`;
      setRecentAlerts(prev => [alertMessage, ...prev.slice(0, 4)]);
      toast.success('Alerte Slack envoyée');
    } catch (error) {
      console.error('Erreur envoi Slack:', error);
      toast.error('Échec envoi alerte Slack');
    }
  };

  // Monitoring des métriques
  useEffect(() => {
    const interval = setInterval(() => {
      const metrics = getMetrics();

      alerts.forEach(alert => {
        if (!alert.enabled) return;

        let shouldTrigger = false;
        let message = '';

        switch (alert.type) {
          case 'performance':
            if (metrics.responseTime > alert.threshold) {
              shouldTrigger = true;
              message = `Temps de réponse élevé: ${metrics.responseTime.toFixed(0)}ms (seuil: ${alert.threshold}ms)`;
            }
            break;
          case 'error':
            if (metrics.crashRate > alert.threshold / 100) {
              shouldTrigger = true;
              message = `Taux de crash élevé: ${(metrics.crashRate * 100).toFixed(2)}% (seuil: ${alert.threshold}%)`;
            }
            break;
          case 'business':
            if (metrics.conversionRate < alert.threshold) {
              shouldTrigger = true;
              message = `Taux de conversion faible: ${metrics.conversionRate.toFixed(1)}% (seuil: ${alert.threshold}%)`;
            }
            break;
        }

        if (shouldTrigger) {
          const now = new Date().toISOString();
          const lastTriggered = alert.lastTriggered ? new Date(alert.lastTriggered) : null;
          const timeSinceLastAlert = lastTriggered ? (Date.now() - lastTriggered.getTime()) / 1000 / 60 : 999; // minutes

          // Éviter le spam d'alertes (minimum 5 minutes entre les alertes)
          if (timeSinceLastAlert > 5) {
            sendSlackAlert(message, alert.type);
            setAlerts(prev => prev.map(a => 
              a.id === alert.id 
                ? { ...a, lastTriggered: now, triggerCount: a.triggerCount + 1 }
                : a
            ));
          }
        }
      });
    }, 30000); // Vérifier toutes les 30 secondes

    return () => clearInterval(interval);
  }, [alerts, config.enabled, getMetrics]);

  const saveConfig = () => {
    localStorage.setItem('slack_webhook', config.webhookUrl);
    toast.success('Configuration Slack sauvegardée');
  };

  const testSlackAlert = () => {
    sendSlackAlert('Test d\'alerte depuis le dashboard Wotro', 'business');
  };

  const toggleAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, enabled: !alert.enabled } : alert
    ));
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'performance': return 'text-yellow-500';
      case 'error': return 'text-red-500';
      case 'business': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            Configuration Slack
          </CardTitle>
          <CardDescription className="text-gray-400">
            Notifications automatiques vers Slack pour les métriques critiques
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              checked={config.enabled}
              onCheckedChange={(enabled) => setConfig(prev => ({ ...prev, enabled }))}
            />
            <span className="text-sm text-gray-300">Activer les alertes Slack</span>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300">Webhook URL Slack</label>
            <Input
              type="url"
              placeholder="https://hooks.slack.com/services/..."
              value={config.webhookUrl}
              onChange={(e) => setConfig(prev => ({ ...prev, webhookUrl: e.target.value }))}
              className="bg-gray-700 border-gray-600 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300">Canal Slack</label>
            <Input
              placeholder="#alerts"
              value={config.channel}
              onChange={(e) => setConfig(prev => ({ ...prev, channel: e.target.value }))}
              className="bg-gray-700 border-gray-600 text-white"
            />
          </div>

          <div className="flex space-x-2">
            <Button onClick={saveConfig} variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-1" />
              Sauvegarder
            </Button>
            <Button onClick={testSlackAlert} variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-1" />
              Test d'alerte
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Règles d'Alertes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={alert.enabled}
                    onCheckedChange={() => toggleAlert(alert.id)}
                  />
                  <div>
                    <p className={`font-medium ${getAlertColor(alert.type)}`}>
                      {alert.type === 'performance' && 'Temps de réponse > 500ms'}
                      {alert.type === 'error' && 'Taux de crash > 0.2%'}
                      {alert.type === 'business' && 'Conversion < 8%'}
                    </p>
                    <p className="text-xs text-gray-400">
                      Déclenchée {alert.triggerCount} fois
                      {alert.lastTriggered && ` • Dernière: ${new Date(alert.lastTriggered).toLocaleString()}`}
                    </p>
                  </div>
                </div>
                <Badge variant={alert.enabled ? "default" : "secondary"}>
                  {alert.enabled ? 'Actif' : 'Inactif'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {recentAlerts.length > 0 && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Alertes Récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentAlerts.map((alert, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 bg-gray-900 rounded">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-gray-300">{alert}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
