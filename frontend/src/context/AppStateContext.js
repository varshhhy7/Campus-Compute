import React, { createContext, useContext, useState } from 'react';

const AppStateContext = createContext();

const initialGPUs = [
  { id: 1, model: 'RTX 3080', vram: 10, vramLabel: '10GB GDDR6X', location: 'Hyderabad, IN', price: 0.22, status: 'live' },
  { id: 2, model: 'RTX 3050', vram: 8, vramLabel: '8GB GDDR6', location: 'Bangalore, IN', price: 0.12, status: 'live' },
  { id: 3, model: 'RTX 4060 Ti', vram: 16, vramLabel: '16GB GDDR6', location: 'Mumbai, IN', price: 0.28, status: 'busy' },
  { id: 4, model: 'RTX 3070', vram: 8, vramLabel: '8GB GDDR6', location: 'Delhi, IN', price: 0.18, status: 'live' },
  { id: 5, model: 'RTX 4090', vram: 24, vramLabel: '24GB GDDR6X', location: 'Pune, IN', price: 0.65, status: 'live' },
  { id: 6, model: 'RTX 3060', vram: 12, vramLabel: '12GB GDDR6', location: 'Chennai, IN', price: 0.15, status: 'busy' },
  { id: 7, model: 'RTX 3090', vram: 24, vramLabel: '24GB GDDR6X', location: 'Kolkata, IN', price: 0.55, status: 'live' },
  { id: 8, model: 'RTX 4070', vram: 12, vramLabel: '12GB GDDR6', location: 'Ahmedabad, IN', price: 0.32, status: 'live' }
];

export function AppStateProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [gpus] = useState(initialGPUs);
  const [selectedGPU, setSelectedGPU] = useState(null);
  const [jobConfig, setJobConfig] = useState(null);
  const [providerOnline, setProviderOnline] = useState(true);

  const value = {
    currentScreen,
    setCurrentScreen,
    gpus,
    selectedGPU,
    setSelectedGPU,
    jobConfig,
    setJobConfig,
    providerOnline,
    setProviderOnline
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}
