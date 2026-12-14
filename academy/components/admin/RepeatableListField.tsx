"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";

type RepeatableListFieldProps<T> = {
  /** Form field name -- the submitted value is a JSON-stringified array.
   * Omit when nesting this field inside another RepeatableListField's row
   * (use `onItemsChange` instead to lift state to the parent row). */
  name?: string;
  label: string;
  description?: string;
  initialItems: T[];
  /** Factory for a fresh row, used when "Add" is clicked. Receives the row's
   * would-be index so e.g. curriculum weeks can default their week number. */
  createItem: (nextIndex: number) => T;
  /** Renders the editable fields for one row. */
  renderItem: (item: T, onChange: (next: T) => void, index: number) => ReactNode;
  addLabel?: string;
  emptyHint?: string;
  /** Fires whenever the list changes -- used for nested lists (e.g. a
   * curriculum week's topics) so the parent row's own state stays in sync. */
  onItemsChange?: (items: T[]) => void;
};

type Row<T> = { key: number; value: T };

/**
 * Generic repeatable-list editor used for every array field on the course
 * and instructor forms (skills, tools, requirements, curriculum weeks,
 * projects, reviews, faq, ...). Keeps its rows in local state and mirrors
 * them into a hidden JSON input so a plain `<form action={serverAction}>`
 * submit carries the whole array -- no client-side fetch required.
 *
 * Simple string arrays pass `renderItem` a text input; richer rows (e.g. a
 * curriculum week) compose their own field group, and can nest another
 * `RepeatableListField` inside (e.g. a week's `topics`).
 *
 * Rows are tracked internally as `{ key, value }` (a stable synthetic id,
 * not the array index) so that reordering or removing a row doesn't cause
 * React to reuse another row's component instance -- which would otherwise
 * leak that row's local state (e.g. a nested topics list) onto the wrong
 * data after the array shifts.
 */
export default function RepeatableListField<T>({
  name,
  label,
  description,
  initialItems,
  createItem,
  renderItem,
  addLabel = "Add",
  emptyHint = "Nothing added yet.",
  onItemsChange,
}: RepeatableListFieldProps<T>) {
  const nextKey = useRef(initialItems.length);
  const [rows, setRows] = useState<Row<T>[]>(() =>
    initialItems.map((value, index) => ({ key: index, value }))
  );

  useEffect(() => {
    onItemsChange?.(rows.map((row) => row.value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows]);

  function updateItem(key: number, next: T) {
    setRows((prev) => prev.map((row) => (row.key === key ? { key, value: next } : row)));
  }

  function addItem() {
    setRows((prev) => {
      const value = createItem(prev.length);
      const row = { key: nextKey.current, value };
      nextKey.current += 1;
      return [...prev, row];
    });
  }

  function removeItem(key: number) {
    setRows((prev) => prev.filter((row) => row.key !== key));
  }

  function moveItem(key: number, direction: -1 | 1) {
    setRows((prev) => {
      const index = prev.findIndex((row) => row.key === key);
      const target = index + direction;
      if (index === -1 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-ink">{label}</p>
          {description ? <p className="text-xs text-faint">{description}</p> : null}
        </div>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          {addLabel}
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/14 px-4 py-6 text-center text-xs text-faint">
          {emptyHint}
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {rows.map((row, index) => (
            <div
              key={row.key}
              className="flex items-start gap-2 rounded-xl border border-white/8 bg-elevated p-3"
            >
              <div className="flex-1">
                {renderItem(row.value, (next) => updateItem(row.key, next), index)}
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(row.key, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${label} item ${index + 1} up`}
                  className="rounded-md px-1.5 py-0.5 text-xs text-faint transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(row.key, 1)}
                  disabled={index === rows.length - 1}
                  aria-label={`Move ${label} item ${index + 1} down`}
                  className="rounded-md px-1.5 py-0.5 text-xs text-faint transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(row.key)}
                  aria-label={`Remove ${label} item ${index + 1}`}
                  className="rounded-md p-1 text-faint transition-colors hover:text-red-400"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {name ? (
        <input type="hidden" name={name} value={JSON.stringify(rows.map((row) => row.value))} />
      ) : null}
    </div>
  );
}

export function TextRow({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-10 w-full rounded-lg border border-white/8 bg-card px-3 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40"
    />
  );
}
