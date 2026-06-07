import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Box, Button, Chip, Container, Grid, Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCourseRedirectUrl, api } from '../services/api';
import { Course } from '../types';
import './CourseDetailPage.scss';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Course>(`/courses/slug/${slug}`)
      .then((response) => setCourse(response.data))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <Container maxWidth="xl" className="course-detail course-detail--loading">
        <Typography>Cargando curso...</Typography>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container maxWidth="xl" className="course-detail course-detail--loading">
        <Typography variant="h4">Curso no encontrado</Typography>
        <Button component={Link} to="/cursos" startIcon={<ArrowBackIcon />} sx={{ mt: 2 }}>
          Volver a cursos
        </Button>
      </Container>
    );
  }

  const points = [
    'Curso digital con acceso online.',
    'Compra y acceso gestionados mediante Hotmart o la plataforma correspondiente.',
    'Ideal para aprender una habilidad concreta desde cualquier lugar.',
    'Kodigo Academy puede recibir comisión por la compra mediante enlace de afiliado.'
  ];

  return (
    <main className="course-detail">
      <Container maxWidth="xl">
        <Button component={Link} to="/cursos" startIcon={<ArrowBackIcon />} color="inherit">
          Volver al catálogo
        </Button>

        <Grid container spacing={4} alignItems="stretch" sx={{ mt: 1 }}>
          <Grid item xs={12} md={7}>
            <Paper className="course-detail__image" style={{ backgroundImage: `url(${course.image_url})` }}>
              <Chip label={course.category_name} color="secondary" />
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper className="course-detail__side">
              <Chip label={course.level} className="course-detail__level" />
              <Typography variant="h1">{course.title}</Typography>
              <Typography color="text.secondary">{course.short_description}</Typography>

              <Box className="course-detail__price">
                <span>Precio</span>
                <strong>{course.price_label}</strong>
              </Box>

              <Button
                component="a"
                href={getCourseRedirectUrl(course.id)}
                target="_blank"
                rel="noreferrer"
                variant="contained"
                color="secondary"
                size="large"
                endIcon={<OpenInNewIcon />}
                fullWidth
              >
                Comprar en plataforma segura
              </Button>

              <Button
                component="a"
                href={`https://wa.me/543571351843?text=Hola,%20quiero%20consultar%20por%20el%20curso:%20${encodeURIComponent(course.title)}`}
                target="_blank"
                rel="noreferrer"
                variant="outlined"
                color="inherit"
                size="large"
                startIcon={<WhatsAppIcon />}
                fullWidth
              >
                Consultar por WhatsApp
              </Button>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={4} sx={{ mt: 1 }}>
          <Grid item xs={12} md={7}>
            <Paper className="course-detail__content">
              <Typography variant="h3">Sobre este curso</Typography>
              <Typography color="text.secondary">{course.description}</Typography>

              <Typography variant="h4">Qué vas a encontrar</Typography>
              <Box className="course-detail__points">
                {points.map((point) => (
                  <span key={point}><CheckCircleIcon /> {point}</span>
                ))}
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper className="course-detail__notice">
              <Typography variant="h5">Aviso importante</Typography>
              <Typography color="text.secondary">
                Kodigo Academy funciona como recomendador de cursos digitales. Antes de comprar, revisá la página oficial del curso, condiciones de acceso, garantía, contenido y datos del productor.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </main>
  );
}
