import "./IngredientsSection.css";
import { IngredientItem } from "./IngredientItem.jsx";

export function IngredientsSection({ ingredients }) {
    return (
        <section className="ingredients">
            <h3 className="ingredients-title">Інгредієнти</h3>
            <ul className="ingredients-list">
                {ingredients.map((ing) => (
                    <IngredientItem key={ing.id} amount={ing.amount} name={ing.name} />
                ))}
            </ul>
        </section>
    );
}