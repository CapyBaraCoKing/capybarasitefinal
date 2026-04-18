import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/layout/AdminLayout';

function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-zinc-400 mt-1">Welcome to the admin panel</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#16161c] rounded-xl p-5 border border-[#27272a]">
          <p className="text-zinc-400 text-sm">Total Members</p>
          <p className="text-2xl font-bold text-white mt-1">1,234</p>
        </div>
        <div className="bg-[#16161c] rounded-xl p-5 border border-[#27272a]">
          <p className="text-zinc-400 text-sm">Online Now</p>
          <p className="text-2xl font-bold text-white mt-1">89</p>
        </div>
        <div className="bg-[#16161c] rounded-xl p-5 border border-[#27272a]">
          <p className="text-zinc-400 text-sm">Messages Today</p>
          <p className="text-2xl font-bold text-white mt-1">5,678</p>
        </div>
        <div className="bg-[#16161c] rounded-xl p-5 border border-[#27272a]">
          <p className="text-zinc-400 text-sm">Channels</p>
          <p className="text-2xl font-bold text-white mt-1">42</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="members" element={<div className="text-zinc-400">Members management coming soon</div>} />
          <Route path="roles" element={<div className="text-zinc-400">Roles management coming soon</div>} />
          <Route path="channels" element={<div className="text-zinc-400">Channels management coming soon</div>} />
          <Route path="moderation" element={<div className="text-zinc-400">Moderation tools coming soon</div>} />
          <Route path="bot" element={<div className="text-zinc-400">Bot control coming soon</div>} />
          <Route path="analytics" element={<div className="text-zinc-400">Analytics coming soon</div>} />
          <Route path="settings" element={<div className="text-zinc-400">Settings coming soon</div>} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;