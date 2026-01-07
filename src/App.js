//import logo from './logo.svg';
import './App.css';
import { Route, Routes,Navigate } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import Profile from './components/Profile';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />


        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }>
           <Route index element={<Profile />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
