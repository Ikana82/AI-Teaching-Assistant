import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';

import Dashboard from './components/Dashboard';
import PlanningTool from './components/Tools/PlanningTool';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 bg-slate-50 min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/perencanaan" element={<PlanningTool />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
