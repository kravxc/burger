import "./burgerIngredients.css";
import ingredientsData from "../../db";
import type { Ingredient } from "../../types/ingredient";
import type AppBurgerIngredientsProps from "../../types/props";
import { useState } from "react";

const AppBurgerIngredients = ({
  onAddIngredient,
  ingredientIds = {},
}: AppBurgerIngredientsProps) => {
  const buns = ingredientsData.filter(
    (item: Ingredient) => item.type === "bun"
  );
  const sauces = ingredientsData.filter(
    (item: Ingredient) => item.type === "sauce"
  );
  const mains = ingredientsData.filter(
    (item: Ingredient) => item.type === "main"
  );

  const handleIngredientClick = (ingredient: Ingredient) => {
    const constructorId = onAddIngredient(ingredient);
    return constructorId;
  };

  const [activeSection, setActiveSection] = useState<
    "buns" | "sauces" | "mains"
  >("buns");

  const renderIngredientCard = (ingredient: Ingredient) => {
    const constructorId = ingredientIds[ingredient._id];

    return (
      <div
        key={ingredient._id}
        className="ingredient-card"
        onClick={() => handleIngredientClick(ingredient)}
      >
        {constructorId && (
          <div className="ingredient-constructor-id">{constructorId}</div>
        )}

        <div className="ingredient-image">
          <img src={ingredient.image} alt={ingredient.name} />
        </div>
        <div className="ingredient-price">
          <span className="price">{ingredient.price}</span>
          <span className="currency">₽</span>
        </div>
        <div className="ingredient-name">{ingredient.name}</div>
      </div>
    );
  };

  const renderSection = () => {
    switch (activeSection) {
      case "buns":
        return (
          <section className="category-section">
            <h2 className="category-title">Булки</h2>
            <div className="ingredients-grid">
              {buns.map((bun: Ingredient) => renderIngredientCard(bun))}
            </div>
          </section>
        );
      case "sauces":
        return (
          <section className="category-section">
            <h2 className="category-title">Соусы</h2>
            <div className="ingredients-grid">
              {sauces.map((sauce: Ingredient) => renderIngredientCard(sauce))}
            </div>
          </section>
        );
      case "mains":
        return (
          <section className="category-section">
            <h2 className="category-title">Начинки</h2>
            <div className="ingredients-grid">
              {mains.map((main: Ingredient) => renderIngredientCard(main))}
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  const isActive = (section: "buns" | "sauces" | "mains") => {
    return activeSection === section ? "active" : "";
  };

  return (
    <>
      <main className="main-content">
        <div className="container">
          <div className="nav-container">
            <div
              className={`nav-item ${isActive("buns")}`}
              onClick={() => setActiveSection("buns")}
            >
              Булки
            </div>
            <div
              className={`nav-item ${isActive("sauces")}`}
              onClick={() => setActiveSection("sauces")}
            >
              Соусы
            </div>
            <div
              className={`nav-item ${isActive("mains")}`}
              onClick={() => setActiveSection("mains")}
            >
              Начинки
            </div>
          </div>

          <div className="ingredients-section">{renderSection()}</div>
        </div>
      </main>
    </>
  );
};

export default AppBurgerIngredients;
