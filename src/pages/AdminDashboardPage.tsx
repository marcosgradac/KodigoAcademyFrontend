import InsightsIcon from '@mui/icons-material/Insights';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import MouseIcon from '@mui/icons-material/Mouse';
import { Box, Grid, Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Stats } from '../types';
import './AdminDashboardPage.scss';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.get<Stats>('/courses/stats')
      .then((response) => setStats(response.data))
      .catch(() => setStats(null));
  }, []);

  const cards = [
    ['Cursos totales', stats?.totals.total_courses || 0, <LibraryBooksIcon />],
    ['Cursos activos', stats?.totals.active_courses || 0, <LocalOfferIcon />],
    ['Categorías', stats?.totals.total_categories || 0, <InsightsIcon />],
    ['Clicks totales', stats?.totals.total_clicks || 0, <MouseIcon />]
  ];

  return (
    <section className="admin-dashboard">
      <Box className="admin-dashboard__header">
        <Typography variant="h2">Dashboard</Typography>
        <Typography color="text.secondary">Resumen de Kodigo Academy y rendimiento de los cursos.</Typography>
      </Box>

      <Grid container spacing={2}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} lg={3} key={card[0] as string}>
            <Paper className="stat-card">
              <span>{card[2]}</span>
              <Typography color="text.secondary">{card[0]}</Typography>
              <strong>{card[1]}</strong>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} md={7}>
          <Paper className="admin-panel-card">
            <Typography variant="h5">Cursos más clickeados</Typography>
            <div className="admin-list">
              {stats?.topCourses?.length ? stats.topCourses.map((course) => (
                <div key={course.id}>
                  <span>{course.title}</span>
                  <strong>{course.click_count} clicks</strong>
                </div>
              )) : <Typography color="text.secondary">Todavía no hay clicks.</Typography>}
            </div>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper className="admin-panel-card">
            <Typography variant="h5">Categorías con más interés</Typography>
            <div className="admin-list">
              {stats?.topCategories?.length ? stats.topCategories.map((category) => (
                <div key={category.slug}>
                  <span>{category.name}</span>
                  <strong>{category.clicks} clicks</strong>
                </div>
              )) : <Typography color="text.secondary">Todavía no hay datos.</Typography>}
            </div>
          </Paper>
        </Grid>
      </Grid>
    </section>
  );
}
