import "./RecipeIntro.css";

export function RecipeIntro({ title, subtitle, story, time, portions, difficulty }) {
    return (
        <section className="recipe-intro">
            <h2 className="recipe-title">{title}</h2>
            <p className="recipe-subtitle">{subtitle}</p>

            <div className="recipe-meta">
                <span>{time} хв</span>
                <span>{portions} порції</span>
                <span>Складність: {difficulty}</span>
            </div>

            <p className="recipe-story">{story}</p>
        </section>
    );
}