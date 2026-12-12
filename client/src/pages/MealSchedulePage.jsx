import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../data/foods.js";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SLOTS = ["Lunch", "Dinner"];
const STORAGE_KEY = "cravekart-meal-schedule";

function loadSchedule() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object") {
      return DAYS.reduce((acc, day) => {
        acc[day] = {
          mealId: parsed[day]?.mealId ?? "",
          slot: SLOTS.includes(parsed[day]?.slot) ? parsed[day].slot : "Lunch",
          note: typeof parsed[day]?.note === "string" ? parsed[day].note : "",
        };
        return acc;
      }, {});
    }
  } catch {
    // fall through to defaults
  }
  return DAYS.reduce((acc, day) => {
    acc[day] = { mealId: "", slot: "Lunch", note: "" };
    return acc;
  }, {});
}

export function MealSchedulePage({ foods }) {
  const navigate = useNavigate();
  const [schedule, setSchedule] = useState(loadSchedule);
  const [saved, setSaved] = useState(false);

  const dailyMeals = useMemo(
    () => foods.filter((food) =>
      ["South Indian", "Snacks", "Pasta", "Chowmein", "Momos"].includes(food.category),
    ),
    [foods],
  );

  const scheduledCount = DAYS.filter((day) => schedule[day]?.mealId).length;

  function updateDay(day, changes) {
    setSchedule((current) => ({ ...current, [day]: { ...current[day], ...changes } }));
    setSaved(false);
  }

  function submit(event) {
    event.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
    setSaved(true);
  }

  return (
    <main className="page-main">
      <div className="page-intro">
        <p className="eyebrow">PLAN YOUR WEEK</p>
        <h1>Your Daily Meal Schedule</h1>
        <p className="page-description">
          Pick a meal and a time slot for each day. We'll keep it saved on this device,
          so your week of ghar jaisa swaad is always ready to order in one tap.
        </p>
      </div>

      {!dailyMeals.length ? (
        <div className="empty-state">
          <h2>No daily meals available yet</h2>
          <p>Please check back soon.</p>
        </div>
      ) : (
        <form className="form-stack" onSubmit={submit}>
          <div className="schedule-grid">
            {DAYS.map((day) => {
              const selection = dailyMeals.find((meal) => String(meal.id) === String(schedule[day].mealId));
              return (
                <section className="schedule-card" key={day}>
                  <h2>{day}</h2>
                  <label>
                    Meal
                    <select
                      value={schedule[day].mealId}
                      onChange={(event) => updateDay(day, { mealId: event.target.value })}
                    >
                      <option value="">No meal selected</option>
                      {dailyMeals.map((meal) => (
                        <option key={meal.id} value={meal.id}>{meal.name} · {formatPrice(meal.price)}</option>
                      ))}
                    </select>
                  </label>
                  <div className="schedule-slot" role="group" aria-label={`${day} time slot`}>
                    {SLOTS.map((slot) => (
                      <label className="schedule-slot-option" key={slot}>
                        <input
                          type="radio"
                          name={`${day}-slot`}
                          checked={schedule[day].slot === slot}
                          onChange={() => updateDay(day, { slot })}
                        />
                        {slot}
                      </label>
                    ))}
                  </div>
                  <label>
                    Note for the kitchen
                    <input
                      type="text"
                      value={schedule[day].note}
                      maxLength={120}
                      placeholder="e.g. less spicy"
                      onChange={(event) => updateDay(day, { note: event.target.value })}
                    />
                  </label>
                  {selection && (
                    <p className="schedule-price">Saved: {formatPrice(selection.price)} / day</p>
                  )}
                </section>
              );
            })}
          </div>
          <div className="schedule-actions">
            <button className="primary-link form-submit" type="submit">
              {saved ? "Schedule saved ✓" : "Save my schedule"}
            </button>
            <p className="demo-notice">
              {scheduledCount
                ? `${scheduledCount} of 7 days planned.`
                : "Pick meals for the days you'd like food delivered."}
            </p>
          </div>
        </form>
      )}
    </main>
  );
}
