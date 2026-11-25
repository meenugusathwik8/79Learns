import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import "./LearningCatalog.css";

function LearningCatalog({ onGeneratePath }) {
  const [topic, setTopic] = useState("");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [approach, setApproach] = useState("Understand the concepts");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
      const result = await fetch(`${apiBaseUrl}/api/generate-learning-path`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, goal, level, approach }),
      });

      const contentType = result.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          `The server returned a web page instead of JSON (HTTP ${result.status}). Check the backend URL and API route.`
        );
      }

      const data = await result.json();

      if (!result.ok) {
        throw new Error(data.error || "Could not create the learning path.");
      }

      onGeneratePath(data.path);
    } catch (error) {
      setErrorMessage(
        error.message || "Could not reach the server. Check that it is running."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="catalog-section">
      <div className="catalog-heading">
        <div>
          <p className="catalog-eyebrow">
            <Sparkles size={14} /> PERSONALIZED LEARNING
          </p>
          <h1>What do you want to learn?</h1>
          <p className="catalog-intro">
            Tell us what you want to know and what you hope to do with it.
          </p>
        </div>
      </div>

      <div className="path-builder-layout">
        <form className="path-builder-form" onSubmit={handleSubmit}>
          <label>
            Topic
            <input
              required
              minLength={2}
              maxLength={80}
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="For example, photography or web development"
            />
          </label>

          <label>
            What do you want to achieve?
            <textarea
              rows="3"
              maxLength={180}
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              placeholder="For example, take better travel photos"
            />
          </label>

          <div className="path-builder-options">
            <label>
              Your level
              <select value={level} onChange={(event) => setLevel(event.target.value)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </label>

            <label>
              Learning approach
              <select
                value={approach}
                onChange={(event) => setApproach(event.target.value)}
              >
                <option>Understand the concepts</option>
                <option>Build a project</option>
              </select>
            </label>
          </div>

          {errorMessage && (
            <p className="path-error" role="alert">{errorMessage}</p>
          )}

          <button className="generate-path-button" type="submit" disabled={isLoading}>
            {isLoading ? "Creating your path…" : "Create my learning path"}
            {!isLoading && <ArrowRight size={16} />}
          </button>
        </form>

        <aside className="path-preview-note">
          <span><Sparkles size={19} /></span>
          <p className="preview-label">YOUR INPUT SHAPES THE PATH</p>
          <h2>Learn with a goal in mind.</h2>
          <p>
            Your topic, experience level, and goal guide the lessons and practice
            activities.
          </p>
          <div className="preview-steps">
            <span><i>1</i> Learn the foundations</span>
            <span><i>2</i> Practice a useful skill</span>
            <span><i>3</i> Apply what you learned</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default LearningCatalog;
