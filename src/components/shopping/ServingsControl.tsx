type ServingsControlProps = {
  recipeTitle: string;
  value: number;
  onChange: (value: number) => void;
};

export function ServingsControl({
  recipeTitle,
  value,
  onChange,
}: ServingsControlProps) {
  const [inputValue, setInputValue] = useState(String(value));
  const inputId = `servings-${recipeTitle.replaceAll(/[^a-zA-Zа-яА-ЯіІїЇєЄ0-9]/g, '-')}`;
  const numericValue = Number(inputValue);
  const isInvalid =
    inputValue === '' || !Number.isInteger(numericValue) || numericValue < 1;

  return (
    <label className="servings-control">
      <span>Порції</span>
      <input
        aria-label={`Порції для «${recipeTitle}»`}
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        value={inputValue}
        aria-invalid={isInvalid}
        aria-describedby={isInvalid ? `${inputId}-error` : undefined}
        onChange={(event) => {
          const next = event.target.value;
          setInputValue(next);
          const parsed = Number(next);
          if (next !== '' && Number.isInteger(parsed) && parsed >= 1) {
            onChange(parsed);
          }
        }}
      />
      {isInvalid && (
        <span className="inline-error" id={`${inputId}-error`} role="alert">
          Вкажіть ціле число від 1.
        </span>
      )}
    </label>
  );
}
import { useState } from 'react';
