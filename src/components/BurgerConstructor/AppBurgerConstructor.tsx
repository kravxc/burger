import type BurgerConstructorProps from "../../types/constructorProps";
import { Lock, Trash } from "lucide-react";
import "./burgerConstructor.css";

const AppBurgerConstructor = ({
  selectedIngredients,
  onClearIngredients,
  onRemoveIngredient,
}: BurgerConstructorProps) => {
  const calculateTotalPrice = () => {
    return selectedIngredients.reduce(
      (total, ingredient) => total + ingredient.price,
      0
    );
  };

  return (
    <div className="selected-ingredients-panel">
      <h2>Выбранные ингредиенты</h2>
      <div className="selected-list">
        {selectedIngredients.length === 0 ? (
          <p>Ингредиенты не выбраны</p>
        ) : (
          <>
            {selectedIngredients.map((ingredient, index) => (
              <div key={index} className="selected-item">
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="selected-image"
                />

                <span className="selected-name">{ingredient.name}</span>
                <span className="selected-price">{ingredient.price} ₽</span>

                <span className="icon">
                  {ingredient.type == "bun" ? (
                    <Lock color="#4f46e5"></Lock>
                  ) : (
                    <Trash
                      color="#e54646ff"
                      onClick={() => onRemoveIngredient(index)}
                    ></Trash>
                  )}
                </span>
              </div>
            ))}
            <div className="total-price">
              Общая стоимость: {calculateTotalPrice()} ₽
            </div>
            <button onClick={onClearIngredients} className="clear-button">
              Очистить
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AppBurgerConstructor;
