import { Container } from '@mui/material';
import Logo from './Logo';
import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <Container maxWidth="xl" className="footer__inner">
        <div>
          <Logo />
          <p>
            Plataforma de recomendación de cursos digitales. Los cursos, pagos y accesos son gestionados por sus respectivos productores y plataformas.
          </p>
        </div>

        <div className="footer__links">
          <a href="/cursos">Cursos</a>
          <a href="/#categorias">Categorías</a>
          <a href="https://wa.me/543571351843" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="/admin/login">Admin</a>
        </div>
      </Container>
    </footer>
  );
}
