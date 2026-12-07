import { Link } from "react-router-dom";
import { foodImageUrl, formatPrice } from "../data/foods.js";

export function FoodCard({ food, onAdd }) {
  return (
    <article className="food-card">
      <Link className="food-card-link" to={`/food/${food.id}`}>
        <div className="food-image-wrap">
          <img
            className="food-image"
            src={foodImageUrl(food.image)}
            alt={food.name}
            loading="lazy"
          />
          {food.tag && <span className="food-tag">{food.tag}</span>}
          <span className="food-time" aria-label={`Ready in ${food.time}`}>
            ◷ {food.time}
          </span>
        </div>
        <div className="food-details">
          <div className="food-title-row">
            <h3>{food.name}</h3>
            <span className="food-rating">★ {food.rating}</span>
          </div>
          <p>{food.description}</p>
        </div>
      </Link>
      <div className="food-buy-row">
        <strong>{formatPrice(food.price)}</strong>
        <button
          className="add-button"
          type="button"
          onClick={() => onAdd(food)}
          aria-label={`Add ${food.name} to cart`}
        >
          Add
        </button>
      </div>
    </article>
  );
}
