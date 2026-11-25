import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Circle,
  Clock3,
  Sparkles,
} from "lucide-react";
import useLocalStorage from "./useLocalStorage.js";
import KnowledgeCheck from "./KnowledgeCheck.jsx";
import "./LessonRoom.css";

function LessonRoom({ path, onBack }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!path) {
    return (
      <section className="lesson-room">
        <button className="lesson-back" onClick={onBack}>
          <ArrowLeft size={15} /> Create a learning path
        </button>
        <h1>Choose a topic to get started</h1>
      </section>
    );
  }

  const lessons = path.lessons ?? [];
  const activeLesson = lessons[activeIndex];
  const lessonQuestions = Array.isArray(activeLesson?.quiz)
    ? activeLesson.quiz
    : activeLesson?.quiz
      ? [activeLesson.quiz]
      : [];
  const isLastLesson = activeIndex === lessons.length - 1;

  if (!activeLesson) return null;

  const storageKey = `79learns-completed-${path.id}`;
  const [completedLessons, setCompletedLessons] = useLocalStorage(storageKey, []);
  const progress = Math.round((completedLessons.length / lessons.length) * 100);
  const isComplete = completedLessons.includes(activeIndex);

  function markComplete() {
    setCompletedLessons((current) =>
      current.includes(activeIndex) ? current : [...current, activeIndex]
    );
  }

  function goToNextLesson() {
    markComplete();
    setActiveIndex((current) => Math.min(current + 1, lessons.length - 1));
  }

  return (
    <section className="lesson-room">
      <header className="lesson-header">
        <button className="lesson-back" onClick={onBack}>
          <ArrowLeft size={15} /> Back to my path
        </button>
        <span><Sparkles size={14} /> {path.approach.toUpperCase()}</span>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <p className="lesson-course-label">{path.level.toUpperCase()} LEARNING PATH</p>
          <h2>{path.topic}</h2>
          <p className="path-goal"><strong>Your goal:</strong> {path.goal}</p>

          <div className="lesson-progress-label">
            <span>PATH PROGRESS</span>
            <strong>{progress}%</strong>
          </div>
          <div className="lesson-progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>

          <nav className="lesson-list" aria-label="Path lessons">
            {lessons.map((lesson, index) => {
              const done = completedLessons.includes(index);

              return (
                <button
                  key={lesson.title}
                  className={activeIndex === index ? "lesson-list-item selected" : "lesson-list-item"}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={done ? "lesson-status done" : "lesson-status"}>
                    {done ? <Check size={13} /> : <Circle size={13} />}
                  </span>
                  <span><strong>{lesson.title}</strong><small>{lesson.duration}</small></span>
                </button>
              );
            })}
          </nav>
        </aside>

        <article className="lesson-content">
          <div className="lesson-content-meta">
            <span>LESSON {String(activeIndex + 1).padStart(2, "0")} OF {lessons.length}</span>
            <span><Clock3 size={13} /> {activeLesson.duration}</span>
          </div>

          {path.isPreview && (
            <p className="lesson-preview-label">
              PREVIEW CONTENT · SAMPLE OUTLINE
            </p>
          )}

          <h1>{activeLesson.title}</h1>
          <p className="lesson-lead">
            This learning path is shaped around your topic and goal.
          </p>

          <div className="lesson-reading">
            {activeLesson.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <aside className="takeaway-card">
            <span><Sparkles size={15} /></span>
            <div><strong>Key takeaway</strong><p>{activeLesson.takeaway}</p></div>
          </aside>

          {lessonQuestions.map((question, index) => (
            <KnowledgeCheck
              key={`${activeIndex}-${index}`}
              question={question}
              questionNumber={index + 1}
              totalQuestions={lessonQuestions.length}
            />
          ))}

          <div className="lesson-actions">
            <button
              className={isComplete ? "complete-button completed" : "complete-button"}
              onClick={markComplete}
            >
              {isComplete ? <Check size={15} /> : <BookOpen size={15} />}
              {isComplete ? "Lesson completed" : "Mark as complete"}
            </button>

            <button
              className="next-lesson-button"
              onClick={isLastLesson ? onBack : goToNextLesson}
            >
              {isLastLesson ? "Create another path" : "Next lesson"} <ArrowRight size={15} />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export default LessonRoom;
