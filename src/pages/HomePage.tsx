import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SecurityIcon from '@mui/icons-material/Security';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { Box, Button, Chip, Container, Grid, Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import CourseCard from '../components/CourseCard';
import { api } from '../services/api';
import { Category, Course } from '../types';
import './HomePage.scss';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);

  useEffect(() => {
    Promise.all([
      api.get<Category[]>('/categories'),
      api.get<Course[]>('/courses?featured=true')
    ]).then(([categoriesResponse, coursesResponse]) => {
      setCategories(categoriesResponse.data);
      setFeaturedCourses(coursesResponse.data.slice(0, 4));
    }).catch(() => {
      setCategories([]);
      setFeaturedCourses([]);
    });
  }, []);

  return (
    <main className="home-page kodigo-page">
      <section className="hero">
        <Container maxWidth="xl">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip icon={<AutoAwesomeIcon />} label="Academia digital afiliada a Hotmart" className="hero__chip" />
              <Typography variant="h1">
                Aprendé habilidades que pueden cambiar tu futuro
              </Typography>
              <Typography className="hero__subtitle">
                Descubrí cursos digitales de programación, inteligencia artificial, marketing, diseño, trading, negocios y más. Una vidriera profesional con cursos seleccionados para que encuentres lo que realmente te interesa.
              </Typography>

              <Box className="hero__actions">
                <Button component={Link} to="/cursos" variant="contained" color="secondary" size="large">
                  Explorar cursos
                </Button>
                <Button component="a" href="#categorias" variant="outlined" color="inherit" size="large">
                  Ver categorías
                </Button>
              </Box>

              <Box className="hero__trust">
                <span><CheckCircleIcon /> Cursos seleccionados</span>
                <span><SecurityIcon /> Compra por Hotmart</span>
                <span><RocketLaunchIcon /> Acceso digital</span>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <div className="hero-visual">
                <div className="hero-visual__glow" />
                <Paper className="hero-visual__panel">
                  <div className="hero-visual__topbar">
                    <span /> <span /> <span />
                  </div>
                  <div className="hero-visual__course hero-visual__course--main">
                    <span>Curso destacado</span>
                    <h3>IA para Emprendedores</h3>
                    <p>Automatizá tareas, creá contenido y mejorá tus ventas.</p>
                  </div>
                  <div className="hero-visual__grid">
                    <div>Programación</div>
                    <div>Marketing</div>
                    <div>Trading</div>
                    <div>Diseño</div>
                  </div>
                </Paper>
                <div className="hero-visual__floating hero-visual__floating--one"><TrendingUpIcon /> + clicks</div>
                <div className="hero-visual__floating hero-visual__floating--two">Hotmart link</div>
              </div>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section id="categorias" className="home-section">
        <Container maxWidth="xl">
          <div className="section-heading">
            <span>Categorías populares</span>
            <Typography variant="h2">Muchos temas, pero bien ordenados</Typography>
            <p>
              La idea no es mostrar cursos al azar. Kodigo Academy organiza diferentes áreas para que cada persona encuentre el curso que necesita según su interés.
            </p>
          </div>

          <Grid container spacing={2.5}>
            {categories.map((category) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={category.id}>
                <CategoryCard category={category} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>

      <section className="home-section home-section--dark">
        <Container maxWidth="xl">
          <div className="section-heading">
            <span>Cursos destacados</span>
            <Typography variant="h2">Opciones recomendadas para empezar</Typography>
            <p>
              Una selección de cursos digitales pensada para descubrir nuevas habilidades y avanzar con propuestas confiables.
            </p>
          </div>

          <Grid container spacing={2.5}>
            {featuredCourses.map((course) => (
              <Grid item xs={12} sm={6} lg={3} key={course.id}>
                <CourseCard course={course} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>

      <section id="como-funciona" className="how-section">
        <Container maxWidth="xl">
          <div className="section-heading">
            <span>Cómo funciona</span>
            <Typography variant="h2">Simple para el usuario y práctico para vos</Typography>
          </div>

          <Grid container spacing={2.5}>
            {[
              ['1', 'Elegís un curso', 'La persona explora las categorías y entra al curso que le interesa.'],
              ['2', 'Compra segura', 'El botón la redirige a Hotmart usando tu enlace de afiliada.'],
              ['3', 'Medís clicks', 'El panel admin registra qué cursos reciben más interés.']
            ].map((item) => (
              <Grid item xs={12} md={4} key={item[0]}>
                <Paper className="step-card">
                  <span>{item[0]}</span>
                  <Typography variant="h5">{item[1]}</Typography>
                  <Typography color="text.secondary">{item[2]}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>
    </main>
  );
}
