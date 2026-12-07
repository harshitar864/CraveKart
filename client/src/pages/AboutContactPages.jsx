import { useState } from "react";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <main className="page-main story-page">
      <div className="page-intro">
        <p className="eyebrow">A LITTLE ABOUT US</p>
        <h1>Good food, shared with love.</h1>
        <p className="page-description">
          CraveKart by Harshita brings the comfort and color of street-food favorites to your everyday table.
        </p>
      </div>
      <section className="story-grid">
        <div className="story-copy">
          <p className="eyebrow">OUR STORY</p>
          <h2>Made for the moments that bring us together.</h2>
          <p>
            CraveKart started with a simple idea: the food you crave should feel special, easy to find, and full of flavor.
            From a quick snack to a meal with friends, our demo menu celebrates familiar favorites with a playful twist.
          </p>
          <p>
            We care about thoughtful ingredients, generous portions, and the little details that make a meal memorable.
            Every dish on this preview menu is sample content for the CraveKart experience.
          </p>
          <Link className="primary-link" to="/menu">Find your next favorite <span aria-hidden="true">→</span></Link>
        </div>
        <div className="story-art" role="img" aria-label="A table filled with colorful food">
          <span className="story-art-note">A LITTLE SPICE<br />A LOT OF LOVE</span>
        </div>
      </section>
      <section className="story-values">
        <article><span aria-hidden="true">✦</span><h3>Made with care</h3><p>Every craving deserves something made thoughtfully.</p></article>
        <article><span aria-hidden="true">♡</span><h3>Local favorites</h3><p>Comforting classics and fresh twists, all in one place.</p></article>
        <article><span aria-hidden="true">☼</span><h3>Good moments</h3><p>Because a delicious meal is always better shared.</p></article>
      </section>
    </main>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="page-main contact-page">
      <div className="page-intro">
        <p className="eyebrow">WE’RE HERE TO HELP</p>
        <h1>Let’s talk cravings.</h1>
        <p className="page-description">Share a question, a suggestion, or a little love for your favorite dish.</p>
      </div>
      <div className="contact-layout">
        <section className="contact-card">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>We’d love to hear from you.</h2>
          <p>Use the form to leave feedback in this local demo. No message is sent to a support team.</p>
          <div className="contact-detail"><span aria-hidden="true">⌖</span><div><strong>CraveKart by Harshita</strong><small>Meerut, Uttar Pradesh, India</small></div></div>
          <div className="contact-detail"><span aria-hidden="true">◷</span><div><strong>Support hours</strong><small>Every day · 11:00 AM – 10:00 PM</small></div></div>
          <Link className="text-link" to="/menu">Back to the menu <span aria-hidden="true">→</span></Link>
        </section>
        <form className="form-panel form-stack contact-form" onSubmit={submit}>
          <h2>Send us a note</h2>
          <label>Your name<input name="name" autoComplete="name" minLength="2" maxLength="80" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
          <label>What’s on your mind?<select name="topic" defaultValue="feedback"><option value="feedback">Feedback</option><option value="order">Order question</option><option value="menu">Menu suggestion</option></select></label>
          <label>Message<textarea name="message" rows="5" minLength="8" maxLength="1000" required /></label>
          {submitted && <p className="form-success" role="status">Thanks for sharing — this preview received your note. No message was sent.</p>}
          <button className="primary-link form-submit" type="submit">Send message <span aria-hidden="true">→</span></button>
          <small className="demo-caption">This frontend preview does not send or store contact messages.</small>
        </form>
      </div>
    </main>
  );
}
