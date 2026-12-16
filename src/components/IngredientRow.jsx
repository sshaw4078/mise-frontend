export const UNITS = ["g", "kg", "ml", "l", "tsp", "tbsp", "cup", "oz", "lb", "each"];

/** One editable ingredient line in the recipe form: quantity, unit, name and an optional note. */
export default function IngredientRow({ ingredient, position, onChange, onRemove, canRemove }) {
  const update = (field) => (event) => onChange(ingredient.key, field, event.target.value);

  return (
    <div className="ingredient-row">
      <input
        type="number"
        min="0.01"
        step="any"
        required
        placeholder="Qty"
        aria-label={`Ingredient ${position} quantity`}
        value={ingredient.quantity}
        onChange={update("quantity")}
      />
      <select
        aria-label={`Ingredient ${position} unit`}
        value={ingredient.unit}
        onChange={update("unit")}
      >
        {UNITS.map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </select>
      <input
        type="text"
        required
        placeholder="Ingredient"
        list="ingredient-suggestions"
        aria-label={`Ingredient ${position} name`}
        value={ingredient.name}
        onChange={update("name")}
      />
      <input
        type="text"
        placeholder="Note (optional)"
        aria-label={`Ingredient ${position} note`}
        value={ingredient.note}
        onChange={update("note")}
      />
      <button
        type="button"
        className="secondary"
        onClick={() => onRemove(ingredient.key)}
        disabled={!canRemove}
        aria-label={`Remove ingredient ${position}`}
      >
        ×
      </button>
    </div>
  );
}