import "./IngredientItem.css";

export function IngredientItem({ amount, name }) {
    return (
        <li className="ingredient-item">
            <span className="ingredient-amount">{amount}</span>
            <span className="ingredient-name">{name}</span>
        </li>
    );
}