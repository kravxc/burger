import type { ConstructorIngredient } from "./ingredient";

export default interface AppBurgerConstructorProps {
  selectedIngredients: ConstructorIngredient[];
  onClearIngredients: () => void;
  onRemoveIngredient: (index: number) => void;
}
