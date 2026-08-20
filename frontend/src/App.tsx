import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Overview from './pages/Overview';
import YieldPrediction from './pages/YieldPrediction';
import ClimateRisk from './pages/ClimateRisk';
import Geography from './pages/Geography';
import Analytics from './pages/Analytics';
import Performance from './pages/Performance';
import Methodology from './pages/Methodology';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="prediction" element={<YieldPrediction />} />
          <Route path="risk" element={<ClimateRisk />} />
          <Route path="geography" element={<Geography />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="performance" element={<Performance />} />
          <Route path="methodology" element={<Methodology />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
