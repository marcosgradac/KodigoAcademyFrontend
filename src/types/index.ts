export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  total_courses?: number;
};

export type CourseLevel = 'Principiante' | 'Intermedio' | 'Avanzado' | 'Todos los niveles';

export type Course = {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  category_id: number;
  category_name: string;
  category_slug: string;
  category_icon: string;
  level: CourseLevel;
  price_label: string;
  image_url: string;
  hotmart_url: string;
  is_featured: boolean;
  is_active: boolean;
  click_count: number;
  created_at?: string;
  updated_at?: string;
};

export type CourseFormData = {
  title: string;
  short_description: string;
  description: string;
  category_id: number;
  level: CourseLevel;
  price_label: string;
  image_url: string;
  hotmart_url: string;
  is_featured: boolean;
  is_active: boolean;
};

export type Stats = {
  totals: {
    total_courses: number;
    active_courses: number;
    total_categories: number;
    total_clicks: number;
  };
  topCourses: Array<Pick<Course, 'id' | 'title' | 'slug' | 'click_count'> & { category_name: string }>;
  topCategories: Array<{ name: string; slug: string; clicks: number }>;
};
