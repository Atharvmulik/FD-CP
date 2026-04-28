import { useLocation, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import Guidance from './pages/Guidance';
import GuidanceResult from './pages/GuidanceResult';
import Counseling from './pages/Counseling';
import TaskKeeper from './pages/TaskKeeper';
import CounsellorChat from "./pages/counsellor-chat";


function App() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fadeIn');

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('fadeOut');
    }
  }, [location, displayLocation]);

  const onAnimationEnd = () => {
    if (transitionStage === 'fadeOut') {
      setTransitionStage('fadeIn');
      setDisplayLocation(location);
    }
  };

  return (
    <>
      <Navbar />
      <div
        className={`page-transition ${transitionStage}`}
        onAnimationEnd={onAnimationEnd}
      >
        <Routes location={displayLocation}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/guidance" element={<Guidance />} />
          <Route path="/guidance-result" element={<GuidanceResult />} />
          <Route path="/counseling" element={<Counseling />} />
          <Route path="/tasks" element={<TaskKeeper />} />
          <Route path="/counsellor-chat" element={<CounsellorChat />} />

        </Routes>
      </div>
    </>
  );
}

export default App;
