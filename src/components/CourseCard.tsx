import { Course } from '../types';
import './CourseCard.scss';

type Props = {
  course: Course;
};

export default function CourseCard({ course }: Props) {
  return (
    <article className="course-card">
      <div className="course-card__image" style={{ backgroundImage: `url(${course.image_url})` }}>
        {course.is_featured ? <span className="chip">Destacado</span> : null}
      </div>

      <div className="course-card__body">
        <span className="course-card__category">{course.category_name}</span>
        <h6>{course.title}</h6>
        <p className="course-card__desc">{course.short_description}</p>

        <div className="course-card__meta">
          <span>{course.level}</span>
          <span>{course.price_label}</span>
        </div>

        <a className="course-card__button" href={`/curso/${course.slug}`}>Ver detalles →</a>
      </div>
    </article>
  );
}
