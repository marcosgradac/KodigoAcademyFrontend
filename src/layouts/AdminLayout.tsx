import AddCircleIcon from '@mui/icons-material/AddCircle';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import SchoolIcon from '@mui/icons-material/School';
import { Button } from '@mui/material';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import './AdminLayout.scss';

export default function AdminLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('kodigo_token');
    navigate('/admin/login');
  }

  return (
    <div className="admin-layout">
      <aside className="admin-layout__sidebar">
        <Logo />

        <nav>
          <NavLink to="/admin/dashboard">
            <DashboardIcon /> Dashboard
          </NavLink>
          <NavLink to="/admin/cursos">
            <SchoolIcon /> Cursos
          </NavLink>
          <NavLink to="/admin/cursos/nuevo">
            <AddCircleIcon /> Crear curso
          </NavLink>
        </nav>

        <Button onClick={handleLogout} startIcon={<LogoutIcon />} variant="outlined" color="inherit">
          Cerrar sesión
        </Button>
      </aside>

      <main className="admin-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
