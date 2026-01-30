"use client";

import { createTodo } from "@/actions/todos";
import { useActionState, useEffect, useRef, useTransition } from "react";

const initialState = { error: "" };

export function AddTodoForm() {
  const [isPending, startTransition] = useTransition();
  const [state, formAction] = useActionState(createTodo, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      await formAction(formData);
    });
  };

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="mb-6 rounded border border-gray-200 bg-white p-4"
    >
      <label className="mb-2 block text-sm font-medium text-gray-700">
        New todo
      </label>

      <div className="flex gap-2">
        <input
          name="title"
          type="text"
          placeholder="What needs to be done?"
          required
          disabled={isPending}
          className="
            flex-1 rounded border border-gray-300 bg-white px-3 py-2 text-sm
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-gray-200
            disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
          "
        />

        <button
          type="submit"
          disabled={isPending}
          className="
            rounded border border-gray-300 bg-gray-50 px-4 py-2 text-sm text-gray-800
            hover:bg-gray-100
            disabled:opacity-60 disabled:cursor-not-allowed
          "
        >
          {isPending ? "Adding..." : "Add"}
        </button>
      </div>

      {state?.error && (
        <div className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      )}
    </form>
  );
}
