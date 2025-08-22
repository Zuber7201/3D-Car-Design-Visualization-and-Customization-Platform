import React, { useState } from 'react';
import Login from './components/Login';
import CarSelection from './components/CarSelection';
import CarCustomizer from './components/CarCustomizer';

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

type AppState = 'login' | 'selection' | 'customizer';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('login');
  const [user, setUser] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const handleLogin = (username: string) => {
    setUser(username);
    setCurrentState('selection');
  };

  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    setCurrentState('customizer');
  };

  const handleBackToSelection = () => {
    setSelectedCar(null);
    setCurrentState('selection');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedCar(null);
    setCurrentState('login');
  };

  if (currentState === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (currentState === 'selection') {
    return (
      <>
        {/* User Header */}
        <div className="fixed top-0 right-0 z-50 p-4">
          <div className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20">
            <span className="mr-3">Welcome, {user}</span>
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300 underline"
            >
              Logout
            </button>
          </div>
        </div>
        <CarSelection onSelectCar={handleSelectCar} />
      </>
    );
  }

  if (currentState === 'customizer' && selectedCar) {
    return (
      <CarCustomizer
        selectedCar={selectedCar}
        onBack={handleBackToSelection}
      />
    );
  }

  return null;
}

export default App;