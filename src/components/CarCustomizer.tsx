import React, { useState } from 'react';
import { ArrowLeft, Download, Share2, Eye } from 'lucide-react';
import Car3DViewer from './Car3DViewer';
import CustomizationPanel from './CustomizationPanel';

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

interface CarCustomizerProps {
  selectedCar: Car;
  onBack: () => void;
}

interface CustomizationOptions {
  color: string;
  wheels: string;
  interior: string;
  accessories: string[];
}

const CarCustomizer: React.FC<CarCustomizerProps> = ({ selectedCar, onBack }) => {
  const [options, setOptions] = useState<CustomizationOptions>({
    color: '#FFFFFF',
    wheels: 'standard',
    interior: 'fabric',
    accessories: []
  });

  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'customize' | 'fullscreen'>('customize');

  const calculateTotalPrice = () => {
    let total = parseInt(selectedCar.price.replace(/[^0-9]/g, ''));
    
    // Add wheel upgrades
    const wheelPrices: { [key: string]: number } = {
      sport: 2500,
      performance: 4500,
      carbon: 8500
    };
    if (options.wheels !== 'standard') {
      total += wheelPrices[options.wheels] || 0;
    }

    // Add interior upgrades
    const interiorPrices: { [key: string]: number } = {
      leather: 3500,
      alcantara: 5500,
      carbon: 7500
    };
    if (options.interior !== 'fabric') {
      total += interiorPrices[options.interior] || 0;
    }

    // Add accessories
    const accessoryPrices: { [key: string]: number } = {
      sunroof: 1200,
      tinted: 800,
      sport: 4500,
      tech: 3200,
      audio: 2100,
      nav: 1800
    };
    options.accessories.forEach(accessory => {
      total += accessoryPrices[accessory] || 0;
    });

    return total;
  };

  if (viewMode === 'fullscreen') {
    return (
      <div className="fixed inset-0 bg-gray-900 z-50">
        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={() => setViewMode('customize')}
            className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>
        <div className="absolute top-4 right-4 z-10 flex space-x-2">
          <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm">
            <Download className="w-6 h-6" />
          </button>
          <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
        <Car3DViewer
          carModel={selectedCar.id}
          color={options.color}
          wheels={options.wheels}
          interior={options.interior}
          onLoad={() => setIsLoading(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-800"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {selectedCar.brand} {selectedCar.name}
              </h1>
              <p className="text-gray-400">{selectedCar.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-400">
              ${calculateTotalPrice().toLocaleString()}
            </p>
            <p className="text-sm text-gray-400">Total Price</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 3D Viewer */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900/50 rounded-xl border border-gray-700 p-4 h-[600px] relative">
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-xl">
                  <div className="text-white text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p>Loading 3D Model...</p>
                  </div>
                </div>
              )}
              <Car3DViewer
                carModel={selectedCar.id}
                color={options.color}
                wheels={options.wheels}
                interior={options.interior}
                onLoad={() => setIsLoading(false)}
              />
              
              {/* Viewer Controls */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <button
                  onClick={() => setViewMode('fullscreen')}
                  className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm"
                  title="Fullscreen View"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm">
                  <Download className="w-5 h-5" />
                </button>
                <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Usage Instructions */}
              <div className="absolute bottom-4 left-4 bg-black/50 text-white p-3 rounded-lg backdrop-blur-sm text-sm">
                <p className="font-semibold mb-1">Controls:</p>
                <p>• Click & drag to rotate</p>
                <p>• Scroll to zoom in/out</p>
              </div>
            </div>
          </div>

          {/* Customization Panel */}
          <div className="lg:col-span-1">
            <CustomizationPanel
              options={options}
              onChange={setOptions}
            />
          </div>
        </div>

        {/* Car Specifications */}
        <div className="mt-8 bg-gray-900/50 rounded-xl border border-gray-700 p-6">
          <h3 className="text-xl font-bold text-white mb-4">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">{selectedCar.specs.power}</p>
              <p className="text-gray-400">Power</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">{selectedCar.specs.acceleration}</p>
              <p className="text-gray-400">0-60 mph</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">{selectedCar.specs.topSpeed}</p>
              <p className="text-gray-400">Top Speed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCustomizer;