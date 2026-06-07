import { Category } from '../types';
import './CategoryCard.scss';

type Props = {
  category: Category;
};

export default function CategoryCard({ category }: Props) {
  return (
    <a className="category-card" href={`/cursos?categoria=${category.slug}`}>
      <span className="category-card__icon">📚</span>
      <h6 className="category-card__title">{category.name}</h6>
      <p className="category-card__desc">{category.description}</p>
      <small>{category.total_courses || 0} cursos</small>
    </a>
  );
}
