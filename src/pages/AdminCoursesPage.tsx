import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Box, Button, Chip, IconButton, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Course } from '../types';
import './AdminCoursesPage.scss';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  function loadCourses() {
    setLoading(true);
    api.get<Course[]>('/courses?includeInactive=true')
      .then((response) => setCourses(response.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }

  async function handleDelete(id: number) {
    const confirmDelete = window.confirm('¿Eliminar este curso?');
    if (!confirmDelete) return;

    await api.delete(`/courses/${id}`);
    loadCourses();
  }

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <section className="admin-courses">
      <Box className="admin-courses__header">
        <div>
          <Typography variant="h2">Cursos</Typography>
          <Typography color="text.secondary">Administrá los cursos y pegá tus links reales de Hotmart.</Typography>
        </div>
        <Button component={Link} to="/admin/cursos/nuevo" variant="contained" color="secondary" startIcon={<AddIcon />}>
          Nuevo curso
        </Button>
      </Box>

      <Paper className="admin-courses__table">
        {loading ? (
          <Typography color="text.secondary">Cargando cursos...</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Curso</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Clicks</TableCell>
                <TableCell align="right">Opciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <strong>{course.title}</strong>
                    <small>{course.short_description}</small>
                  </TableCell>
                  <TableCell>{course.category_name}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip label={course.is_active ? 'Activo' : 'Oculto'} color={course.is_active ? 'success' : 'default'} size="small" />
                      {course.is_featured ? <Chip label="Destacado" color="secondary" size="small" /> : null}
                    </Box>
                  </TableCell>
                  <TableCell>{course.click_count}</TableCell>
                  <TableCell align="right">
                    <IconButton component={Link} to={`/curso/${course.slug}`} target="_blank" color="inherit">
                      <OpenInNewIcon />
                    </IconButton>
                    <IconButton component={Link} to={`/admin/cursos/${course.id}/editar`} color="secondary">
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(course.id)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </section>
  );
}
