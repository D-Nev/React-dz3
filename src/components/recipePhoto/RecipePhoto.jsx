import "./RecipePhoto.css";

export function RecipePhoto({ imageSrc, imageAlt }) {
    return (
        <section className="recipe-photo">
            <div className="photo-wrapper">
                <img src={imageSrc} alt={imageAlt} />
            </div>
        </section>
    );
}