"use client";

import { deleteTodo, toggleIsCompleted } from "@/actions/todos";
import { useOptimistic, useTransition } from "react";

type TodoItemProps = {
  id: string;
  title: string;
  completed: boolean;
};

export function TodoItem({ id, title, completed }: TodoItemProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticCompleted, updateOptimisticCompleted] =
    useOptimistic(completed);

  const handleDelete = () => {
    startTransition(async () => {
      await deleteTodo(id);
    });
  };

  const handleUpdate = () => {
    startTransition(async () => {
      updateOptimisticCompleted(!optimisticCompleted);
      await toggleIsCompleted(id);
    });
  };

  return (
    <div className="flex items-center gap-3 rounded bg-white p-3">
      <form action={handleUpdate}>
        <button
          type="submit"
          disabled={isPending}
          className="flex-shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
          aria-label={
            optimisticCompleted ? "Mark as not completed" : "Mark as completed"
          }
        >
          <div
            className={[
              "flex h-5 w-5 items-center justify-center rounded border",
              "transition-colors",
              optimisticCompleted
                ? "border-gray-500 bg-gray-700"
                : "border-gray-300 bg-white",
            ].join(" ")}
          >
            {optimisticCompleted && (
              <svg
                className="h-3 w-3 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
        </button>
      </form>

      <span
        className={[
          "flex-1 text-sm",
          optimisticCompleted ? "text-gray-500 line-through" : "text-gray-900",
        ].join(" ")}
      >
        {title}
      </span>

      {isPending && <span className="text-xs text-gray-500">Saving…</span>}

      <form action={handleDelete}>
        <button
          type="submit"
          disabled={isPending}
          className="rounded border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Delete
        </button>
      </form>
    </div>
  );
}
