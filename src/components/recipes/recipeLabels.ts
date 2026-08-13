import type { DietCompatibility, Recipe } from '../../domain/types';

export const categoryLabels: Record<Recipe['category'], string> = {
  breakfast: 'Сніданок',
  soup: 'Суп',
  main: 'Основна страва',
  side: 'Гарнір',
  snack: 'Перекус',
  dessert: 'Десерт',
  drink: 'Напій',
  bakery: 'Випічка',
};

export const lactoseLabels: Record<Recipe['lactoseStatus'], string> = {
  contains: 'Містить лактозу',
  lactose_free: 'Без лактози',
  optional: 'Лактоза залежить від необов’язкового інгредієнта',
  unknown: 'Статус лактози не визначено',
};

export const compatibilityLabels: Record<DietCompatibility['status'], string> =
  {
    compatible: 'Сумісний',
    compatible_with_adaptation: 'Сумісний з адаптацією',
    individual_tolerance: 'Індивідуальна переносимість',
    not_compatible: 'Несумісний',
  };

export const unitLabels: Record<string, string> = {
  g: 'г',
  kg: 'кг',
  ml: 'мл',
  lb: 'lb',
  l: 'л',
  piece: 'шт.',
  pinch: 'щіпка',
  bunch: 'пучок',
  tsp: 'ч. л.',
  tbsp: 'ст. л.',
  cup: 'скл.',
};
