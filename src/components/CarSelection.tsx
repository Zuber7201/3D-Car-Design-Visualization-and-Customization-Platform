import React from 'react';
import { ChevronRight, Zap, Settings, Star } from 'lucide-react';

interface Car {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  image: string;
  specs: {
    power: string;
    acceleration: string;
    topSpeed: string;
  };
}

interface CarSelectionProps {
  onSelectCar: (car: Car) => void;
}

const CarSelection: React.FC<CarSelectionProps> = ({ onSelectCar }) => {
  const cars: Car[] = [
    {
      id: 'tesla-model-s',
      name: 'Model S',
      brand: 'Tesla',
      category: 'Electric Luxury',
      price: '$94,990',
      image: 'https://images.pexels.com/photos/919073/pexels-photo-919073.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '1020 HP',
        acceleration: '1.99s 0-60',
        topSpeed: '200 mph'
      }
    },
    {
      id: 'bmw-m4',
      name: 'M4 Competition',
      brand: 'BMW',
      category: 'Sports Coupe',
      price: '$74,700',
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '503 HP',
        acceleration: '3.8s 0-60',
        topSpeed: '180 mph'
      }
    },
    {
      id: 'porsche-911',
      name: '911 Turbo S',
      brand: 'Porsche',
      category: 'Sports Car',
      price: '$207,000',
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '640 HP',
        acceleration: '2.6s 0-60',
        topSpeed: '205 mph'
      }
    },
    {
      id: 'lamborghini-huracan',
      name: 'Huracán EVO',
      brand: 'Lamborghini',
      category: 'Supercar',
      price: '$248,295',
      image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '631 HP',
        acceleration: '2.9s 0-60',
        topSpeed: '202 mph'
      }
    },
    {
      id: 'audi-rs7',
      name: 'RS7 Sportback',
      brand: 'Audi',
      category: 'Performance GT',
      price: '$117,000',
      image: 'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '591 HP',
        acceleration: '3.6s 0-60',
        topSpeed: '174 mph'
      }
    },
    {
      id: 'mercedes-amg-gt',
      name: 'AMG GT 63 S',
      brand: 'Mercedes-AMG',
      category: '4-Door Coupe',
      price: '$161,900',
      image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        power: '630 HP',
        acceleration: '3.1s 0-60',
        topSpeed: '195 mph'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your <span className="text-blue-500">Dream Car</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Select from our premium collection of high-performance vehicles and customize every detail to your preference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => onSelectCar(car)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {car.category}
                </div>
                <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full">
                  <Star className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{car.brand}</h3>
                    <p className="text-gray-300">{car.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-400">{car.price}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400">
                      <Zap className="w-4 h-4 mr-1" />
                      Power
                    </div>
                    <span className="text-white font-semibold">{car.specs.power}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400">
                      <Settings className="w-4 h-4 mr-1" />
                      0-60 mph
                    </div>
                    <span className="text-white font-semibold">{car.specs.acceleration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400">
                      <ChevronRight className="w-4 h-4 mr-1" />
                      Top Speed
                    </div>
                    <span className="text-white font-semibold">{car.specs.topSpeed}</span>
                  </div>
                </div>

                <button
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center group"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCar(car);
                  }}
                >
                  Customize This Car
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarSelection;