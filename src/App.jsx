import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  LayoutDashboard,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import LearningCatalog from "./LearningCatalog.jsx";
import ProjectStudio from "./ProjectStudio.jsx";
import LessonRoom from "./LessonRoom.jsx";
import useLocalStorage from "./useLocalStorage.js";
import "./App.css";

const screens = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "theory", label: "Theoretical learning", icon: BookOpen },
  { id: "projects", label: "Practical building", icon: Code2 },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "community", label: "Community", icon: Users },
];

const validScreens = [...screens.map((screen) => screen.id), "lesson"];

function readScreenFromHash() {
  const screen = window.location.hash.slice(1);
  return validScreens.includes(screen) ? screen : "overview";
}

function Sidebar({ activeScreen, onNavigate }) {
  return (
    <aside className="app-sidebar">
      <button className="app-brand" onClick={() => onNavigate("overview")}>
        <span className="app-brand-mark"><Sparkles size={18} /></span>
        <span>79<span className="brand-accent">learns</span></span>
      </button>

      <div className="app-workspace">
        <span className="app-workspace-avatar">A</span>
        <span className="app-workspace-copy">
          <strong>Aria&apos;s space</strong>
          <small>Personal workspace</small>
        </span>
      </div>

      <p className="app-nav-label">WORKSPACE</p>
      <nav className="app-nav" aria-label="Main navigation">
        {screens.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={activeScreen === id ? "app-nav-link active" : "app-nav-link"}
            onClick={() => onNavigate(id)}
            aria-current={activeScreen === id ? "page" : undefined}
          >
            <Icon size={18} />
            <span>{label}</span>
            {id === "community" && <span className="app-nav-count">3</span>}
          </button>
        ))}
      </nav>

      <div className="app-sidebar-bottom">
        <div className="app-tip">
          <Sparkles size={16} />
          <strong>Small steps add up.</strong>
          <p>Keep showing up for your learning goals.</p>
        </div>
        <div className="app-profile">
          <span className="profile-avatar">AS</span>
          <span>
            <strong>Aria Shah</strong>
            <small>Free plan</small>
          </span>
        </div>
      </div>
    </aside>
  );
}

function MobileNavigation({ activeScreen, onNavigate }) {
  const items = [
    { id: "overview", label: "Home", icon: LayoutDashboard },
    { id: "theory", label: "Learn", icon: BookOpen },
    { id: "projects", label: "Build", icon: Code2 },
    { id: "lesson", label: "Lesson", icon: Sparkles },
  ];

  return (
    <nav className="mobile-tabbar" aria-label="Mobile navigation">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={activeScreen === id ? "mobile-tab active" : "mobile-tab"}
          onClick={() => onNavigate(id)}
          aria-current={activeScreen === id ? "page" : undefined}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function TopBar({ title }) {
  return (
    <header className="app-topbar">
      <div className="app-breadcrumb">
        <span>Workspace</span><i>/</i><strong>{title}</strong>
      </div>
      <label className="app-search">
        <Search size={16} />
        <input placeholder="Search 79learns..." />
      </label>
      <span className="app-user-avatar">AS</span>
    </header>
  );
}

function Overview({ onNavigate, weeklyHours, onLogSession }) {
  return (
    <div className="overview-screen">
      <div className="overview-greeting">
        <div>
          <p className="app-eyebrow">YOUR LEARNING SPACE</p>
          <h1>Good morning, Aria <span>✳</span></h1>
          <p>A little progress each day adds up. What would you like to work on?</p>
        </div>
        <button className="weekly-goal-button">
          <Target size={16} /> Set a weekly goal
        </button>
      </div>

      <section className="overview-hero">
        <div className="overview-hero-copy">
          <p><Sparkles size={14} /> YOUR NEXT STEP</p>
          <span>YOUR NEXT LEARNING PATH</span>
          <h2>Learn something<br />you care about.</h2>
          <p className="hero-description">
            Choose a topic and goal. We&apos;ll shape a learning path around them.
          </p>
          <button onClick={() => onNavigate("theory")}>
            Create a learning path <ArrowRight size={15} />
          </button>
        </div>
        <div className="overview-hero-art" aria-hidden="true">
          <Sparkles size={52} />
        </div>
      </section>

      <section className="overview-stats">
        <article>
          <span>Current streak</span>
          <strong>4 days</strong>
          <small>Keep your habit going</small>
        </article>
        <article>
          <span>Learning this week</span>
          <strong>{weeklyHours} hours</strong>
          <small>Track your learning time</small>
          <button onClick={onLogSession}>
            Log 30-minute session <ArrowRight size={13} />
          </button>
        </article>
      </section>

      <div className="overview-section-heading">
        <p className="app-eyebrow">CHOOSE YOUR FLOW</p>
        <h2>How do you want to learn today?</h2>
      </div>

      <section className="overview-modes">
        <button onClick={() => onNavigate("theory")}>
          <span className="overview-mode-icon theory"><BookOpen size={20} /></span>
          <small>THINK DEEPER</small>
          <strong>Theoretical learning</strong>
          <span>Choose any subject and build understanding at your pace.</span>
          <i>Create a learning path <ArrowRight size={14} /></i>
        </button>
        <button onClick={() => onNavigate("projects")}>
          <span className="overview-mode-icon practice"><Code2 size={20} /></span>
          <small>MAKE IT REAL</small>
          <strong>Practical building</strong>
          <span>Turn what you know into projects you can show and share.</span>
          <i>Open project workspace <ArrowRight size={14} /></i>
        </button>
      </section>
    </div>
  );
}

function SimpleScreen({ title, description }) {
  return (
    <section className="simple-screen">
      <p className="app-eyebrow">79LEARNS WORKSPACE</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function App() {
  const [activeScreen, setActiveScreen] = useState(readScreenFromHash);
  const [selectedPath, setSelectedPath] = useLocalStorage(
    "79learns-current-path",
    null
  );
  const [extraSessions, setExtraSessions] = useLocalStorage(
    "79learns-extra-sessions",
    0
  );

  const weeklyHours = (6.5 + extraSessions * 0.5).toFixed(1);

  function navigateTo(screen) {
    if (!validScreens.includes(screen)) return;

    setActiveScreen(screen);
    const nextHash = `#${screen}`;

    if (window.location.hash !== nextHash) {
      window.history.pushState({ screen }, "", nextHash);
    }
  }

  function openGeneratedPath(path) {
    setSelectedPath(path);
    navigateTo("lesson");
  }

  useEffect(() => {
    function handleBackOrForward() {
      setActiveScreen(readScreenFromHash());
    }

    window.addEventListener("popstate", handleBackOrForward);
    return () => window.removeEventListener("popstate", handleBackOrForward);
  }, []);

  function renderScreen() {
    switch (activeScreen) {
      case "theory":
        return <LearningCatalog onGeneratePath={openGeneratedPath} />;
      case "projects":
        return <ProjectStudio />;
      case "lesson":
        return (
          <LessonRoom
            path={selectedPath}
            onBack={() => navigateTo("theory")}
          />
        );
      case "discover":
        return (
          <SimpleScreen
            title="Discover"
            description="New learning paths and projects are coming soon."
          />
        );
      case "community":
        return (
          <SimpleScreen
            title="Community"
            description="Find other curious learners and share what you build."
          />
        );
      default:
        return (
          <Overview
            onNavigate={navigateTo}
            weeklyHours={weeklyHours}
            onLogSession={() => setExtraSessions((count) => count + 1)}
          />
        );
    }
  }

  const titles = {
    overview: "Overview",
    theory: "Create a learning path",
    projects: "Practical building",
    lesson: selectedPath?.topic ?? "Lesson room",
    discover: "Discover",
    community: "Community",
  };

  return (
    <div className="app-frame">
      <Sidebar activeScreen={activeScreen} onNavigate={navigateTo} />
      <main className="app-main">
        <TopBar title={titles[activeScreen]} />
        {renderScreen()}
      </main>
      <MobileNavigation activeScreen={activeScreen} onNavigate={navigateTo} />
    </div>
  );
}

export default App;