import { useState } from "react";
import AppBurgerIngredients from "./components/BurgerIngredients/AppBurgerIngredients";
import AppBurgerConstructor from "./components/BurgerConstructor/AppBurgerConstructor";
import AppHeader from "./components/Header/AppHeader";
import type { ConstructorIngredient, Ingredient } from "./types/ingredient";
import "./App.css";

function App() {
  const [ingredientIds, setIngredientIds] = useState({});

  const [selectedIngredients, setSelectedIngredients] = useState<
    ConstructorIngredient[]
  >([]);

  const [nextId, setNextId] = useState(1);

  const handleAddIngredient = (ingredient: Ingredient): string => {
    const constructorId = nextId.toString();
    const constructorIngredient: ConstructorIngredient = {
      ...ingredient,
      constructorId,
    };

    setSelectedIngredients((prev) => [...prev, constructorIngredient]);
    setIngredientIds((prev) => ({
      ...prev,
      [ingredient._id]: constructorId,
    }));
    setNextId((prev) => prev + 1);

    console.log(constructorIngredient);
    return constructorId;
  };
  const handleClearIngredients = () => {
    setSelectedIngredients([]);
    setNextId(1);
    setIngredientIds({});
  };

  const handleRemoveIngredient = (index: number) => {
    setSelectedIngredients((prev) => {
      const updatedIngredients = prev.filter((_, i) => i !== index);

      const reindexedIngredients = updatedIngredients.map(
        (ingredient, newIndex) => ({
          ...ingredient,
          constructorId: (newIndex + 1).toString(),
        })
      );

      const updatedIngredientIds: Record<string, string> = {};
      reindexedIngredients.forEach((ingredient) => {
        updatedIngredientIds[ingredient._id] = ingredient.constructorId;
      });

      setIngredientIds(updatedIngredientIds);
      setNextId(reindexedIngredients.length + 1);

      return reindexedIngredients;
    });
  };

  return (
    <div className="App">
      <AppHeader />
      <div className="app-container">
        <AppBurgerIngredients
          onAddIngredient={handleAddIngredient}
          ingredientIds={ingredientIds}
        />
        <AppBurgerConstructor
          selectedIngredients={selectedIngredients}
          onClearIngredients={handleClearIngredients}
          onRemoveIngredient={handleRemoveIngredient}
        />
      </div>
    </div>
  );
}

export default App;
