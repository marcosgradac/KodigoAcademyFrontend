import { Button, Container } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import './Navbar.scss';

export default function Navbar() {
  return (
    <header className="navbar">
      <Container maxWidth="xl" className="navbar__inner">
        <Logo />

        <nav className="navbar__links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/cursos">Cursos</NavLink>
          <a href="/#categorias">Categorías</a>
          <a href="/#como-funciona">Cómo funciona</a>
        </nav>

        <Button component={Link} to="/cursos" variant="contained" color="secondary">
          Explorar cursos
        </Button>
      </Container>
    </header>
  );
}
