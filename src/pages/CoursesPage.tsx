import SearchIcon from '@mui/icons-material/Search';
import { Box, Container, FormControl, Grid, InputAdornment, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { api } from '../services/api';
import { Category, Course } from '../types';
import './CoursesPage.scss';

export default function CoursesPage() {
  const [params, setParams] = useSearchParams();
  const initialCategory = params.get('categoria') || 'todas';

  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);

  const filteredCourses = useMemo(() => courses, [courses]);

  useEffect(() => {
    api.get<Category[]>('/categories')
      .then((response) => setCategories(response.data))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.set('search', search);
    if (category && category !== 'todas') query.set('category', category);

    setParams(category !== 'todas' ? { categoria: category } : {});
    setLoading(true);

    api.get<Course[]>(`/courses?${query.toString()}`)
      .then((response) => setCourses(response.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, [search, category, setParams]);

  return (
    <main className="courses-page">
      <Container maxWidth="xl">
        <section className="courses-page__header">
          <Typography variant="h1">Catálogo de cursos</Typography>
          <Typography color="text.secondary">
            Explorá cursos digitales organizados por categoría. Cada botón de compra te lleva a la plataforma correspondiente usando el enlace de afiliado.
          </Typography>
        </section>

        <Box className="courses-page__filters">
          <TextField
            label="Buscar curso"
            value={search}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />

          <FormControl>
            <InputLabel>Categoría</InputLabel>
            <Select label="Categoría" value={category} onChange={(event: SelectChangeEvent<string>) => setCategory(event.target.value)}>
              <MenuItem value="todas">Todas</MenuItem>
              {categories.map((item) => (
                <MenuItem value={item.slug} key={item.id}>{item.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {loading ? (
          <Typography color="text.secondary">Cargando cursos...</Typography>
        ) : filteredCourses.length ? (
          <Grid container spacing={2.5}>
            {filteredCourses.map((course) => (
              <Grid item xs={12} sm={6} lg={3} key={course.id}>
                <CourseCard course={course} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box className="courses-page__empty">
            <Typography variant="h5">No encontramos cursos con esos filtros</Typography>
            <Typography color="text.secondary">Probá con otra categoría o una búsqueda más general.</Typography>
          </Box>
        )}
      </Container>
    </main>
  );
}
