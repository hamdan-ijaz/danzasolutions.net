"use client";

import type { CourseFaq, CourseProject, CourseReview, CurriculumWeek } from "@/data/courses";
import RepeatableListField, { TextRow } from "./RepeatableListField";
import { inputClassName, textareaClassName } from "./FormField";

// Small, composed row editors for the richer repeatable groups on the course
// form (curriculum weeks, projects, reviews, faq). Each one is built on top
// of the same generic RepeatableListField -- curriculum weeks even nest one
// inside another, for the per-week topics list.

export function CurriculumWeekRow({
  week,
  onChange,
}: {
  week: CurriculumWeek;
  onChange: (next: CurriculumWeek) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <label className="flex flex-col gap-1 text-xs text-faint">
          Week #
          <input
            type="number"
            min={1}
            value={week.week}
            onChange={(event) => onChange({ ...week, week: Number(event.target.value) || 0 })}
            className={inputClassName}
          />
        </label>
        <label className="col-span-2 flex flex-col gap-1 text-xs text-faint">
          Title
          <input
            type="text"
            value={week.title}
            onChange={(event) => onChange({ ...week, title: event.target.value })}
            placeholder="e.g. React Fundamentals"
            className={inputClassName}
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs text-faint">
          Lessons
          <input
            type="number"
            min={0}
            value={week.lessons}
            onChange={(event) => onChange({ ...week, lessons: Number(event.target.value) || 0 })}
            className={inputClassName}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-faint">
          Hours
          <input
            type="number"
            min={0}
            value={week.hours}
            onChange={(event) => onChange({ ...week, hours: Number(event.target.value) || 0 })}
            className={inputClassName}
          />
        </label>
      </div>
      {/* Nested RepeatableListField: no `name` (not submitted directly --
          its values are lifted into the parent week object via
          onItemsChange, and travel to the server inside the outer
          curriculum field's own JSON payload). */}
      <RepeatableListField<string>
        label="Topics"
        initialItems={week.topics}
        createItem={() => ""}
        addLabel="Add topic"
        emptyHint="No topics yet."
        onItemsChange={(topics) => onChange({ ...week, topics })}
        renderItem={(topic, onTopicChange) => (
          <TextRow value={topic} onChange={onTopicChange} placeholder="Topic covered this week" />
        )}
      />
    </div>
  );
}

export function ProjectRow({
  project,
  onChange,
}: {
  project: CourseProject;
  onChange: (next: CourseProject) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <label className="flex flex-col gap-1 text-xs text-faint">
          Label
          <input
            type="text"
            value={project.label}
            onChange={(event) => onChange({ ...project, label: event.target.value })}
            placeholder="Project 01"
            className={inputClassName}
          />
        </label>
        <label className="col-span-2 flex flex-col gap-1 text-xs text-faint">
          Title
          <input
            type="text"
            value={project.title}
            onChange={(event) => onChange({ ...project, title: event.target.value })}
            placeholder="Admin Dashboard"
            className={inputClassName}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-xs text-faint">
        Description
        <textarea
          value={project.description}
          onChange={(event) => onChange({ ...project, description: event.target.value })}
          rows={2}
          className={textareaClassName}
        />
      </label>
    </div>
  );
}

export function ReviewRow({
  review,
  onChange,
}: {
  review: CourseReview;
  onChange: (next: CourseReview) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <label className="flex flex-col gap-1 text-xs text-faint">
          Name
          <input
            type="text"
            value={review.name}
            onChange={(event) => onChange({ ...review, name: event.target.value })}
            className={inputClassName}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-faint">
          Role
          <input
            type="text"
            value={review.role}
            onChange={(event) => onChange({ ...review, role: event.target.value })}
            className={inputClassName}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-faint">
          Rating (1-5)
          <input
            type="number"
            min={1}
            max={5}
            value={review.rating}
            onChange={(event) => onChange({ ...review, rating: Number(event.target.value) || 0 })}
            className={inputClassName}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-xs text-faint">
        Review text
        <textarea
          value={review.text}
          onChange={(event) => onChange({ ...review, text: event.target.value })}
          rows={2}
          className={textareaClassName}
        />
      </label>
    </div>
  );
}

export function FaqRow({ faq, onChange }: { faq: CourseFaq; onChange: (next: CourseFaq) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-xs text-faint">
        Question
        <input
          type="text"
          value={faq.question}
          onChange={(event) => onChange({ ...faq, question: event.target.value })}
          className={inputClassName}
        />
      </label>
      <label className="flex flex-col gap-1 text-xs text-faint">
        Answer
        <textarea
          value={faq.answer}
          onChange={(event) => onChange({ ...faq, answer: event.target.value })}
          rows={2}
          className={textareaClassName}
        />
      </label>
    </div>
  );
}
