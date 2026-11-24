import React, { useState } from "react";
import { ArrowLeft, Check, Circle, Sparkles } from "lucide-react";
import useLocalStorage from "./useLocalStorage.js";
import "./ProjectWorkspace.css";

const fallbackSteps = [
  "Describe the problem your project will solve",
  "Sketch the main screen or user flow",
  "Build a first working version",
  "Ask someone to try it and note their feedback",
];

function ProjectWorkspace({ project, onBack, onProgressChange }) {
  const projectKey =
    project.id ?? project.title.toLowerCase().replaceAll(" ", "-");
  const steps = project.steps ?? fallbackSteps;

  const [checkedSteps, setCheckedSteps] = useLocalStorage(
    `79learns-project-steps-${projectKey}`,
    []
  );
  const [notes, setNotes] = useLocalStorage(
    `79learns-project-notes-${projectKey}`,
    ""
  );

  const progress = Math.round((checkedSteps.length / steps.length) * 100);

  function toggleStep(index) {
    const nextCheckedSteps = checkedSteps.includes(index)
      ? checkedSteps.filter((step) => step !== index)
      : [...checkedSteps, index];

    setCheckedSteps(nextCheckedSteps);

    const nextProgress = Math.round(
      (nextCheckedSteps.length / steps.length) * 100
    );
    onProgressChange(nextProgress);
  }

  return (
    <section className="project-workspace">
      <button className="workspace-back" onClick={onBack}>
        <ArrowLeft size={15} /> Back to projects
      </button>

      <div className="workspace-title">
        <div>
          <p className="workspace-eyebrow"><Sparkles size={14} /> PROJECT WORKSPACE</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <span className="workspace-progress-badge">{progress}% complete</span>
      </div>

      <div className="workspace-grid">
        <section className="workspace-panel">
          <div className="workspace-panel-heading">
            <div>
              <span>YOUR BUILD PLAN</span>
              <h2>Make progress one step at a time</h2>
            </div>
            <strong>{checkedSteps.length}/{steps.length}</strong>
          </div>

          <div className="workspace-steps">
            {steps.map((step, index) => {
              const checked = checkedSteps.includes(index);

              return (
                <button
                  key={step}
                  className={checked ? "workspace-step checked" : "workspace-step"}
                  onClick={() => toggleStep(index)}
                  aria-pressed={checked}
                >
                  {checked ? <Check size={17} /> : <Circle size={17} />}
                  <span>
                    <small>STEP {index + 1}</small>
                    <strong>{step}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          {progress === 100 && (
            <div className="project-finished">
              <Check size={17} />
              <span><strong>Project complete!</strong> Your progress is saved.</span>
            </div>
          )}
        </section>

        <section className="workspace-panel notes-panel">
          <div className="workspace-panel-heading">
            <div>
              <span>YOUR NOTES</span>
              <h2>Capture ideas as you build</h2>
            </div>
          </div>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Write down ideas, questions, or feedback..."
          />
          <small>Your notes save automatically in this browser.</small>
        </section>
      </div>
    </section>
  );
}

export default ProjectWorkspace;