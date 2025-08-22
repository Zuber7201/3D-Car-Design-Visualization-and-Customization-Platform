import React from 'react';
import { Palette, Settings, ShipWheel as Wheel, Car } from 'lucide-react';

interface CustomizationOptions {
  color: string;
  wheels: string;
  interior: string;
  accessories: string[];
}

interface CustomizationPanelProps {
  options: CustomizationOptions;
  onChange: (options: CustomizationOptions) => void;
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({ options, onChange }) => {
  const colors = [
    { name: 'Arctic White', value: '#FFFFFF', premium: false },
    { name: 'Jet Black', value: '#1a1a1a', premium: false },
    { name: 'Racing Red', value: '#DC143C', premium: true },
    { name: 'Electric Blue', value: '#0066FF', premium: true },
    { name: 'Sunset Orange', value: '#FF6600', premium: true },
    { name: 'Forest Green', value: '#228B22', premium: true },
    { name: 'Royal Purple', value: '#6A0DAD', premium: true },
    { name: 'Silver Metallic', value: '#C0C0C0', premium: false },
    { name: 'Matte Black', value: '#2a2a2a', premium: true },
    { name: 'Pearl White', value: '#F8F8FF', premium: true },
    { name: 'Deep Blue', value: '#003366', premium: true },
    { name: 'Champagne Gold', value: '#F7E7CE', premium: true }
  ];

  const wheelOptions = [
    { name: 'Standard 18"', value: 'standard', price: 'Included' },
    { name: 'Sport 19"', value: 'sport', price: '+$2,500' },
    { name: 'Performance 20"', value: 'performance', price: '+$4,500' },
    { name: 'Carbon Fiber 21"', value: 'carbon', price: '+$8,500' }
  ];

  const interiorOptions = [
    { name: 'Standard Fabric', value: 'fabric', price: 'Included' },
    { name: 'Premium Leather', value: 'leather', price: '+$3,500' },
    { name: 'Alcantara Sport', value: 'alcantara', price: '+$5,500' },
    { name: 'Carbon Fiber Trim', value: 'carbon', price: '+$7,500' }
  ];

  const accessoryOptions = [
    { name: 'Sunroof', value: 'sunroof', price: '+$1,200' },
    { name: 'Tinted Windows', value: 'tinted', price: '+$800' },
    { name: 'Sport Package', value: 'sport', price: '+$4,500' },
    { name: 'Technology Package', value: 'tech', price: '+$3,200' },
    { name: 'Premium Audio', value: 'audio', price: '+$2,100' },
    { name: 'Navigation System', value: 'nav', price: '+$1,800' }
  ];

  const handleColorChange = (color: string) => {
    onChange({ ...options, color });
  };

  const handleWheelChange = (wheels: string) => {
    onChange({ ...options, wheels });
  };

  const handleInteriorChange = (interior: string) => {
    onChange({ ...options, interior });
  };

  const handleAccessoryToggle = (accessory: string) => {
    const accessories = options.accessories.includes(accessory)
      ? options.accessories.filter(a => a !== accessory)
      : [...options.accessories, accessory];
    onChange({ ...options, accessories });
  };

  return (
    <div className="bg-gray-900/95 backdrop-blur-sm p-6 rounded-xl border border-gray-700 max-h-[600px] overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
        <Settings className="w-6 h-6 mr-2 text-blue-400" />
        Customize Your Car
      </h2>

      {/* Color Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <Palette className="w-5 h-5 mr-2 text-blue-400" />
          Exterior Color
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {colors.map((color) => (
            <div
              key={color.value}
              className={`relative p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                options.color === color.value
                  ? 'ring-2 ring-blue-400 bg-gray-800'
                  : 'bg-gray-800/50 hover:bg-gray-800'
              }`}
              onClick={() => handleColorChange(color.value)}
            >
              <div
                className="w-full h-8 rounded-md border border-gray-600 mb-2"
                style={{ backgroundColor: color.value }}
              ></div>
              <p className="text-sm text-white font-medium">{color.name}</p>
              {color.premium && (
                <span className="absolute top-1 right-1 bg-orange-500 text-white text-xs px-1 py-0.5 rounded">
                  Premium
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Wheel Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <Wheel className="w-5 h-5 mr-2 text-blue-400" />
          Wheels
        </h3>
        <div className="space-y-3">
          {wheelOptions.map((wheel) => (
            <div
              key={wheel.value}
              className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                options.wheels === wheel.value
                  ? 'ring-2 ring-blue-400 bg-gray-800'
                  : 'bg-gray-800/50 hover:bg-gray-800'
              }`}
              onClick={() => handleWheelChange(wheel.value)}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">{wheel.name}</span>
                <span className="text-blue-400 font-semibold">{wheel.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interior Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <Car className="w-5 h-5 mr-2 text-blue-400" />
          Interior
        </h3>
        <div className="space-y-3">
          {interiorOptions.map((interior) => (
            <div
              key={interior.value}
              className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                options.interior === interior.value
                  ? 'ring-2 ring-blue-400 bg-gray-800'
                  : 'bg-gray-800/50 hover:bg-gray-800'
              }`}
              onClick={() => handleInteriorChange(interior.value)}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">{interior.name}</span>
                <span className="text-blue-400 font-semibold">{interior.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessories */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <Settings className="w-5 h-5 mr-2 text-blue-400" />
          Accessories
        </h3>
        <div className="space-y-2">
          {accessoryOptions.map((accessory) => (
            <label
              key={accessory.value}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 cursor-pointer transition-all duration-200"
            >
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={options.accessories.includes(accessory.value)}
                  onChange={() => handleAccessoryToggle(accessory.value)}
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <span className="ml-3 text-white font-medium">{accessory.name}</span>
              </div>
              <span className="text-blue-400 font-semibold">{accessory.price}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200">
          Save Configuration
        </button>
        <button className="flex-1 bg-gray-700 text-white font-semibold py-3 rounded-lg hover:bg-gray-600 transition-all duration-200">
          Reset to Default
        </button>
      </div>
    </div>
  );
};

export default CustomizationPanel;