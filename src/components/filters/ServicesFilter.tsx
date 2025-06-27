
import { Badge } from '@/components/ui/badge';
import { Wifi, Car, Coffee, Utensils, Sparkles, Shield } from 'lucide-react';

interface ServicesFilterProps {
  selectedServices: string[];
  onServicesChange: (services: string[]) => void;
}

const servicesList = [
  { value: 'wifi', label: 'WiFi', icon: Wifi },
  { value: 'parking', label: 'Parking', icon: Car },
  { value: 'parking_discret', label: 'Parking discret', icon: Shield },
  { value: 'room_service', label: 'Room Service', icon: Utensils },
  { value: 'climatisation', label: 'Climatisation', icon: Sparkles },
  { value: 'petit_dejeuner', label: 'Petit-déjeuner', icon: Coffee }
];

const ServicesFilter = ({ selectedServices, onServicesChange }: ServicesFilterProps) => {
  const toggleService = (service: string) => {
    const newServices = selectedServices.includes(service)
      ? selectedServices.filter(s => s !== service)
      : [...selectedServices, service];
    onServicesChange(newServices);
  };

  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Services recherchés
      </label>
      <div className="space-y-2">
        {servicesList.map((service) => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.value}
              onClick={() => toggleService(service.value)}
              className={`
                flex items-center p-2 rounded-lg cursor-pointer transition-all duration-200
                ${selectedServices.includes(service.value)
                  ? 'bg-[#F6B800] text-[#121212]'
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                }
              `}
            >
              <IconComponent className="w-4 h-4 mr-2" />
              <span className="text-sm">{service.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServicesFilter;
