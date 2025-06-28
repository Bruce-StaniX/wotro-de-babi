
import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationSystemProps {
  notifications: Notification[];
  onRemove: (id: string) => void;
}

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'success':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'error':
      return <AlertCircle className="w-5 h-5 text-red-500" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    default:
      return <Info className="w-5 h-5 text-blue-500" />;
  }
};

const getNotificationStyles = (type: NotificationType) => {
  switch (type) {
    case 'success':
      return 'border-l-4 border-l-green-500 bg-green-50 dark:bg-green-950/20';
    case 'error':
      return 'border-l-4 border-l-red-500 bg-red-50 dark:bg-red-950/20';
    case 'warning':
      return 'border-l-4 border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20';
    default:
      return 'border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950/20';
  }
};

const NotificationItem: React.FC<{
  notification: Notification;
  onRemove: (id: string) => void;
}> = ({ notification, onRemove }) => {
  useEffect(() => {
    if (notification.duration) {
      const timer = setTimeout(() => {
        onRemove(notification.id);
      }, notification.duration);

      return () => clearTimeout(timer);
    }
  }, [notification.id, notification.duration, onRemove]);

  return (
    <Card className={`p-4 mb-3 transition-all duration-300 hover:shadow-md ${getNotificationStyles(notification.type)}`}>
      <div className="flex items-start space-x-3">
        {getNotificationIcon(notification.type)}
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {notification.title}
          </h4>
          {notification.message && (
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
              {notification.message}
            </p>
          )}
          
          {notification.action && (
            <div className="mt-3">
              <Button
                size="sm"
                variant="outline"
                onClick={notification.action.onClick}
                className="text-xs"
              >
                {notification.action.label}
              </Button>
            </div>
          )}
        </div>
        
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onRemove(notification.id)}
          className="flex-shrink-0 h-8 w-8 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};

const NotificationSystem: React.FC<NotificationSystemProps> = ({
  notifications,
  onRemove
}) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <div className="space-y-2">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
};

export default NotificationSystem;
