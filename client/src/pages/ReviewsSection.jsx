import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import { formatPrice } from "../data/foods.js";

const STORAGE_KEY = "cravekart-reviews";

function loadReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) {
      return parsed.filter((review) =>
        review && typeof review === "object"
        && typeof review.name === "string"
        && typeof review.comment === "string"
        && Number.isFinite(review.rating)
        && typeof review.createdAt === "string",
      );
    }
  } catch {
    // fall through to empty
  }
  return [];
}

function StarRating({ value = 0, onSelect, name }) {
  return (
    <div className="review-stars" role={onSelect ? "radiogroup" : undefined} aria-label={onSelect ? "Your rating" : `Rated ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        if (!onSelect) {
          return <span key={star} className={star <= value ? "is-filled" : ""} aria-hidden="true">★</span>;
        }
        return (
          <label key={star} className="review-star-input">
            <input
              type="radio"
              name={name}
              value={star}
              checked={value === star}
              onChange={() => onSelect(star)}
            />
            <span className={star <= value ? "is-filled" : ""} aria-hidden="true">★</span>
            <span className="visually-hidden">{star} star{star > 1 ? "s" : ""}</span>
          </label>
        );
      })}
    </div>
  );
}

export function ReviewsSection({ foods }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState(loadReviews);
  const [form, setForm] = useState({ foodId: "", rating: 0, comment: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    setError("");
    if (!form.foodId) {
      setError("Please pick the dish you're reviewing.");
      return;
    }
    if (!form.rating) {
      setError("Please choose a star rating.");
      return;
    }
    const comment = form.comment.trim();
    if (comment.length < 5) {
      setError("Please write a few words about the dish.");
      return;
    }
    const review = {
      name: user?.name || "Guest customer",
      foodId: form.foodId,
      rating: form.rating,
      comment,
      createdAt: new Date().toISOString(),
    };
    const nextReviews = [review, ...reviews];
    setReviews(nextReviews);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReviews));
    } catch {
      // saving is best-effort; the review still shows this visit
    }
    setForm({ foodId: "", rating: 0, comment: "" });
    setSubmitted(true);
  }

  const averageRating = reviews.length
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <section className="home-section reviews-section" id="reviews">
      <div className="section-heading">
        <div><p className="eyebrow">HONEST WORDS FROM OUR CUSTOMERS</p><h2>Reviews &amp; Ratings</h2></div>
        {averageRating && (
          <div className="reviews-average">
            <strong>{averageRating}</strong>
            <StarRating value={Math.round(Number(averageRating))} />
            <small>from {reviews.length} real {reviews.length === 1 ? "review" : "reviews"}</small>
          </div>
        )}
      </div>

      {reviews.length ? (
        <div className="review-grid">
          {reviews.map((review, index) => {
            const food = foods.find((item) => String(item.id) === String(review.foodId));
            return (
              <article className="review-card" key={`${review.createdAt}-${index}`}>
                <div className="review-card-head">
                  <strong>{review.name}</strong>
                  <small>{new Date(review.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</small>
                </div>
                <StarRating value={review.rating} />
                {food && <p className="review-dish">about <Link to={`/food/${food.id}`}>{food.name}</Link></p>}
                <p className="review-comment">{review.comment}</p>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="empty-copy">
          No reviews yet — be the first to share how your meal was. We only show
          reviews written by real customers here.
        </p>
      )}

      <form className="review-form form-stack" onSubmit={submit}>
        <h3>{submitted ? "Thanks for your feedback!" : "Write a review"}</h3>
        <label>
          Which dish?
          <select value={form.foodId} onChange={(event) => setForm((current) => ({ ...current, foodId: event.target.value }))}>
            <option value="">Choose a dish</option>
            {foods.map((food) => (
              <option key={food.id} value={food.id}>{food.name}</option>
            ))}
          </select>
        </label>
        <div>
          Your rating
          <StarRating
            value={form.rating}
            name="new-review-rating"
            onSelect={(rating) => setForm((current) => ({ ...current, rating }))}
          />
        </div>
        <label>
          Your review
          <textarea
            value={form.comment}
            rows={3}
            maxLength={400}
            placeholder="How was the food? (min 5 characters)"
            onChange={(event) => setForm((current) => ({ ...current, comment: event.target.value }))}
          />
        </label>
        {error && <p className="request-error" role="alert">{error}</p>}
        <button className="primary-link form-submit" type="submit">Share review</button>
        <p className="demo-notice">Reviews are saved on this device and only genuine customer submissions are shown.</p>
      </form>
    </section>
  );
}
