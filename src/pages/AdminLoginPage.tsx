import LoginIcon from '@mui/icons-material/Login';
import { Alert, Button, Paper, TextField, Typography } from '@mui/material';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { api } from '../services/api';
import './AdminLoginPage.scss';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('kodigo_token', response.data.token);
      navigate('/admin/dashboard');
    } catch {
      setError('Email o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <section className="admin-login__brand">
        <Logo />
        <Typography variant="h1">Panel privado para gestionar Kodigo Academy</Typography>
        <Typography>
          Cargá cursos, pegá tus links de Hotmart, destacá productos y medí cuáles reciben más clicks.
        </Typography>
      </section>

      <Paper component="form" className="admin-login__form" onSubmit={handleSubmit}>
        <Typography variant="h4">Iniciar sesión</Typography>
        <Typography color="text.secondary">Ingresá con tu cuenta administradora.</Typography>

        {error ? <Alert severity="error">{error}</Alert> : null}

        <TextField label="Email" value={email} onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)} fullWidth />
        <TextField label="Contraseña" type="password" value={password} onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)} fullWidth />

        <Button type="submit" variant="contained" color="secondary" size="large" endIcon={<LoginIcon />} disabled={loading}>
          {loading ? 'Ingresando...' : 'Entrar al admin'}
        </Button>
      </Paper>
    </main>
  );
}
