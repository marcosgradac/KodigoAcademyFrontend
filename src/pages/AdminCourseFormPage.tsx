import SaveIcon from '@mui/icons-material/Save';
import { Alert, Box, Button, FormControl, FormControlLabel, InputLabel, MenuItem, Paper, Select, Switch, TextField, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { Category, Course, CourseFormData, CourseLevel } from '../types';
import './AdminCourseFormPage.scss';

const emptyForm: CourseFormData = {
  title: '',
  short_description: '',
  description: '',
  category_id: 1,
  level: 'Principiante',
  price_label: 'Ver precio en Hotmart',
  image_url: '',
  hotmart_url: 'https://www.hotmart.com/',
  is_featured: false,
  is_active: true
};

const levels: CourseLevel[] = ['Principiante', 'Intermedio', 'Avanzado', 'Todos los niveles'];

export default function AdminCourseFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState<CourseFormData>(emptyForm);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function updateField<K extends keyof CourseFormData>(field: K, value: CourseFormData[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    api.get<Category[]>('/categories')
      .then((response) => {
        setCategories(response.data);
        if (response.data.length) {
          setForm((current) => ({ ...current, category_id: current.category_id || response.data[0].id }));
        }
      })
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!id) return;

    api.get<Course>(`/courses/${id}`)
      .then((response) => {
        const course = response.data;
        setForm({
          title: course.title,
          short_description: course.short_description,
          description: course.description,
          category_id: course.category_id,
          level: course.level,
          price_label: course.price_label,
          image_url: course.image_url || '',
          hotmart_url: course.hotmart_url,
          is_featured: Boolean(course.is_featured),
          is_active: Boolean(course.is_active)
        });
      })
      .catch(() => setError('No se pudo cargar el curso.'));
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEdit) {
        await api.put(`/courses/${id}`, form);
      } else {
        await api.post('/courses', form);
      }

      navigate('/admin/cursos');
    } catch {
      setError('No se pudo guardar. Revisá que todos los campos estén completos y que el link sea válido.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-course-form">
      <Box className="admin-course-form__header">
        <div>
          <Typography variant="h2">{isEdit ? 'Editar curso' : 'Crear curso'}</Typography>
          <Typography color="text.secondary">
            Completá la información comercial del curso.
          </Typography>
        </div>
        <Button component={Link} to="/admin/cursos" color="inherit" variant="outlined">
          Volver
        </Button>
      </Box>

      <Paper component="form" onSubmit={handleSubmit} className="admin-course-form__paper">
        {error ? <Alert severity="error">{error}</Alert> : null}

        <div className="admin-course-form__grid">
          <TextField label="Título" value={form.title} onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('title', event.target.value)} required />
          <FormControl required>
            <InputLabel>Categoría</InputLabel>
            <Select
              label="Categoría"
              value={String(form.category_id)}
              onChange={(event: SelectChangeEvent<string>) => updateField('category_id', Number(event.target.value))}
            >
              {categories.map((category) => (
                <MenuItem key={category.id} value={String(category.id)}>{category.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <TextField
          label="Descripción corta"
          value={form.short_description}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('short_description', event.target.value)}
          required
          multiline
          rows={2}
        />

        <TextField
          label="Descripción completa"
          value={form.description}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('description', event.target.value)}
          required
          multiline
          rows={6}
        />

        <div className="admin-course-form__grid">
          <FormControl required>
            <InputLabel>Nivel</InputLabel>
            <Select label="Nivel" value={form.level} onChange={(event: SelectChangeEvent<CourseLevel>) => updateField('level', event.target.value as CourseLevel)}>
              {levels.map((level) => <MenuItem value={level} key={level}>{level}</MenuItem>)}
            </Select>
          </FormControl>

          <TextField label="Precio visible" value={form.price_label} onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('price_label', event.target.value)} />
        </div>

        <TextField
          label="URL de imagen"
          value={form.image_url}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('image_url', event.target.value)}
          placeholder="https://..."
        />

        <TextField
          label="Link afiliado de Hotmart"
          value={form.hotmart_url}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('hotmart_url', event.target.value)}
          placeholder="https://go.hotmart.com/..."
          required
        />

        <Box className="admin-course-form__switches">
          <FormControlLabel
            control={<Switch checked={form.is_featured} onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('is_featured', event.target.checked)} />}
            label="Curso destacado"
          />
          <FormControlLabel
            control={<Switch checked={form.is_active} onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('is_active', event.target.checked)} />}
            label="Curso activo"
          />
        </Box>

        <Button type="submit" variant="contained" color="secondary" size="large" startIcon={<SaveIcon />} disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar curso'}
        </Button>
      </Paper>
    </section>
  );
}
