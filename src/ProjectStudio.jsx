import React, { useState } from "react";
import { ArrowRight, Check, Code2, Plus, Sparkles, X } from "lucide-react";
import useLocalStorage from "./useLocalStorage.js";
import ProjectWorkspace from "./ProjectWorkspace.jsx";
import "./ProjectStudio.css";

const starterSteps = [
  "Describe the problem your project will solve",
  "Sketch the main screen or user flow",
  "Build a first working version",
  "Ask someone to try it and note their feedback",
];

const starterProjects = [
  {
    id: "first-ai-app",
    title: "Your first AI-powered app",
    description: "Build a small app that turns a question into a helpful answer.",
    skill: "AI & MACHINE LEARNING",
    progress: 0,
    status: "Planned",
    color: "violet",
    steps: starterSteps,
  },
  {
    id: "personal-portfolio",
    title: "Personal portfolio",
    description: "Create a simple home for your work, ideas, and contact details.",
    skill: "WEB DEVELOPMENT",
    progress: 0,
    status: "Planned",
    color: "teal",
    steps: starterSteps,
  },
  {
    id: "daily-app-redesign",
    title: "Redesign a daily app",
    description: "Choose an app you use and make one screen easier to understand.",
    skill: "PRODUCT DESIGN",
    progress: 100,
    status: "Completed",
    color: "orange",
    steps: starterSteps,
  },
];

const filters = ["All projects", "In progress", "Planned", "Completed"];

function ProjectStudio() {
  const [projects, setProjects] = useLocalStorage("79learns-projects", starterProjects);
  const [activeFilter, setActiveFilter] = useState("All projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const visibleProjects =
    activeFilter === "All projects"
      ? projects
      : projects.filter((project) => project.status === activeFilter);

  function createProject(event) {
    event.preventDefault();

    const newProject = {
      id: `project-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || "A new idea ready to take shape.",
      skill: "PERSONAL PROJECT",
      progress: 0,
      status: "Planned",
      color: "teal",
      steps: starterSteps,
    };

    setProjects((current) => [newProject, ...current]);
    setTitle("");
    setDescription("");
    setIsFormOpen(false);
    setActiveFilter("All projects");
  }

  function updateProgress(projectId, progress) {
    const status =
      progress === 100 ? "Completed" : progress > 0 ? "In progress" : "Planned";

    setProjects((current) =>
      current.map((project) =>
        project.id === projectId ? { ...project, progress, status } : project
      )
    );

    setSelectedProject((current) =>
      current && current.id === projectId
        ? { ...current, progress, status }
        : current
    );
  }

  if (selectedProject) {
    return (
      <ProjectWorkspace
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
        onProgressChange={(progress) => updateProgress(selectedProject.id, progress)}
      />
    );
  }

  return (
    <section className="studio-section">
      <div className="studio-heading">
        <div>
          <p className="studio-eyebrow"><Code2 size={14} /> PRACTICAL BUILDING</p>
          <h1>Turn ideas into projects</h1>
          <p>Practice your skills by making things you can show and share.</p>
        </div>
        <button className="create-project-button" onClick={() => setIsFormOpen(true)}>
          <Plus size={16} /> Create project
        </button>
      </div>

      <div className="studio-toolbar">
        <div className="project-filters" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "project-filter selected" : "project-filter"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="project-count">{visibleProjects.length} projects</span>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.id ?? project.title}>
            <div className={`project-visual ${project.color}`}>
              <Code2 size={25} />
              <Sparkles size={14} className="project-sparkle" />
            </div>

            <div className="project-card-body">
              <div className="project-card-meta">
                <span>{project.skill}</span>
                <span className={`status-pill ${project.status.toLowerCase().replace(" ", "-")}`}>
                  {project.status === "Completed" && <Check size={11} />}
                  {project.status}
                </span>
              </div>

              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="project-progress-label">
                <span>Progress</span>
                <strong>{project.progress}%</strong>
              </div>
              <div className="project-progress-track">
                <span style={{ width: `${project.progress}%` }} />
              </div>

              <button
                className="open-project-button"
                onClick={() => setSelectedProject(project)}
              >
                {project.status === "Completed" ? "Review project" : "Open project"}
                <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {visibleProjects.length === 0 && (
        <div className="no-projects">
          <Code2 size={22} />
          <strong>No projects in this view</strong>
          <span>Choose another filter or create a project.</span>
        </div>
      )}

      {isFormOpen && (
        <div className="project-modal-backdrop">
          <section className="project-modal" role="dialog" aria-modal="true">
            <div className="modal-heading">
              <div><p>START SOMETHING NEW</p><h2>Create a project</h2></div>
              <button className="close-modal" onClick={() => setIsFormOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={createProject}>
              <label>
                Project name
                <input
                  autoFocus
                  required
                  maxLength={60}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="For example, a study planner"
                />
              </label>
              <label>
                What do you want to make?
                <textarea
                  rows="3"
                  maxLength={180}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Describe your idea in one sentence"
                />
              </label>
              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setIsFormOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="create-project-button">
                  Create project <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}

export default ProjectStudio;