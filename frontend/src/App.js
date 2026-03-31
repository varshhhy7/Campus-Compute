import { useState, useEffect } from "react";
import "@/App.css";
import Navbar from "@/components/Navbar";
import Home from "@/screens/Home";
import Marketplace from "@/screens/Marketplace";
import JobSubmission from "@/screens/JobSubmission";
import JobMonitor from "@/screens/JobMonitor";
import Dashboard from "@/screens/Dashboard";
import Pricing from "@/screens/Pricing";
import { AppStateProvider, useAppState } from "@/context/AppStateContext";

function AppContent() {
  const { currentScreen, setCurrentScreen } = useAppState();
  const [transitioning, setTransitioning] = useState(false);

  const navigateTo = (screen) => {
    if (screen === currentScreen) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      window.scrollTo(0, 0);
      setTimeout(() => setTransitioning(false), 50);
    }, 150);
  };

  useEffect(() => {
    window.navigateTo = navigateTo;
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home navigateTo={navigateTo} />;
      case 'marketplace':
        return <Marketplace navigateTo={navigateTo} />;
      case 'submit':
        return <JobSubmission navigateTo={navigateTo} />;
      case 'monitor':
        return <JobMonitor navigateTo={navigateTo} />;
      case 'dashboard':
        return <Dashboard navigateTo={navigateTo} />;
      case 'pricing':
        return <Pricing navigateTo={navigateTo} />;
      default:
        return <Home navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="App">
      <Navbar navigateTo={navigateTo} currentScreen={currentScreen} />
      <div className={`screen-container ${transitioning ? 'transitioning' : ''}`} data-testid="screen-container">
        {renderScreen()}
      </div>
    </div>
  );
}

function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}

export default App;
