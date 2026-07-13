import { Link } from 'react-router-dom';

export function RecipeNotFoundState() {
  return (
    <section className="page" aria-labelledby="page-title">
      <p className="eyebrow">Рецепти</p>
      <h1 id="page-title">Рецепт не знайдено</h1>
      <p>Перевірте адресу або поверніться до демонстраційного каталогу.</p>
      <Link className="text-link" to="/recipes">
        Повернутися до каталогу
      </Link>
    </section>
  );
}
