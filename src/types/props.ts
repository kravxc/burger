import type { Ingredient } from "./ingredient";

export default interface AppBurgerIngredientsProps {
  onAddIngredient: (ingredient: Ingredient) => string;
  ingredientIds: Record<string, string>;
}
