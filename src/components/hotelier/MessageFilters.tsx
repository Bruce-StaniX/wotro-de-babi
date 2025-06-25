
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X } from 'lucide-react';

interface MessageFiltersProps {
  isOpen: boolean;
  onClose: () => void;
  filters: MessageFilters;
  onFiltersChange: (filters: MessageFilters) => void;
}

export interface MessageFilters {
  status: string[];
  hotels: string[];
  unreadOnly: boolean;
  dateRange: string;
}

const MessageFiltersDialog = ({ isOpen, onClose, filters, onFiltersChange }: MessageFiltersProps) => {
  const statusOptions = [
    { value: 'online', label: 'En ligne', color: 'bg-green-500' },
    { value: 'offline', label: 'Hors ligne', color: 'bg-gray-500' }
  ];

  const hotelOptions = [
    'Villa Prestige Cocody',
    'Relax Inn Plateau',
    'Hotel Ivoire',
    'Pullman Abidjan'
  ];

  const dateRangeOptions = [
    { value: 'today', label: "Aujourd'hui" },
    { value: 'week', label: 'Cette semaine' },
    { value: 'month', label: 'Ce mois' },
    { value: 'all', label: 'Toutes les dates' }
  ];

  const handleStatusChange = (status: string, checked: boolean) => {
    const newStatus = checked 
      ? [...filters.status, status]
      : filters.status.filter(s => s !== status);
    
    onFiltersChange({ ...filters, status: newStatus });
  };

  const handleHotelChange = (hotel: string, checked: boolean) => {
    const newHotels = checked 
      ? [...filters.hotels, hotel]
      : filters.hotels.filter(h => h !== hotel);
    
    onFiltersChange({ ...filters, hotels: newHotels });
  };

  const clearFilters = () => {
    onFiltersChange({
      status: [],
      hotels: [],
      unreadOnly: false,
      dateRange: 'all'
    });
  };

  const hasActiveFilters = filters.status.length > 0 || 
                          filters.hotels.length > 0 || 
                          filters.unreadOnly || 
                          filters.dateRange !== 'all';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] max-w-md z-[100]">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800] flex items-center justify-between">
            Filtrer les conversations
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-[#FFF8F0]"
            >
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Statut des clients */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Statut des clients
            </label>
            <div className="space-y-2">
              {statusOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`status-${option.value}`}
                    checked={filters.status.includes(option.value)}
                    onCheckedChange={(checked) => handleStatusChange(option.value, checked as boolean)}
                    className="border-gray-600"
                  />
                  <label 
                    htmlFor={`status-${option.value}`}
                    className="flex items-center space-x-2 text-sm cursor-pointer"
                  >
                    <div className={`w-2 h-2 rounded-full ${option.color}`} />
                    <span>{option.label}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Établissements */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Établissements
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {hotelOptions.map((hotel) => (
                <div key={hotel} className="flex items-center space-x-2">
                  <Checkbox
                    id={`hotel-${hotel}`}
                    checked={filters.hotels.includes(hotel)}
                    onCheckedChange={(checked) => handleHotelChange(hotel, checked as boolean)}
                    className="border-gray-600"
                  />
                  <label 
                    htmlFor={`hotel-${hotel}`}
                    className="text-sm cursor-pointer"
                  >
                    {hotel}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Messages non lus uniquement */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="unread-only"
              checked={filters.unreadOnly}
              onCheckedChange={(checked) => onFiltersChange({ ...filters, unreadOnly: checked as boolean })}
              className="border-gray-600"
            />
            <label htmlFor="unread-only" className="text-sm cursor-pointer">
              Messages non lus uniquement
            </label>
          </div>

          {/* Période */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Période
            </label>
            <Select value={filters.dateRange} onValueChange={(value) => onFiltersChange({ ...filters, dateRange: value })}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 z-[110]">
                {dateRangeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtres actifs */}
          {hasActiveFilters && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#FFF8F0]">Filtres actifs</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-gray-400 hover:text-[#FFF8F0] text-xs"
                >
                  Effacer tout
                </Button>
              </div>
              <div className="flex flex-wrap gap-1">
                {filters.status.map((status) => (
                  <Badge 
                    key={status} 
                    variant="secondary" 
                    className="text-xs bg-gray-700 text-gray-300"
                  >
                    {statusOptions.find(s => s.value === status)?.label}
                  </Badge>
                ))}
                {filters.hotels.map((hotel) => (
                  <Badge 
                    key={hotel} 
                    variant="secondary" 
                    className="text-xs bg-gray-700 text-gray-300"
                  >
                    {hotel}
                  </Badge>
                ))}
                {filters.unreadOnly && (
                  <Badge variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                    Non lus
                  </Badge>
                )}
                {filters.dateRange !== 'all' && (
                  <Badge variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                    {dateRangeOptions.find(d => d.value === filters.dateRange)?.label}
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Annuler
            </Button>
            <Button
              onClick={onClose}
              className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            >
              Appliquer
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MessageFiltersDialog;
