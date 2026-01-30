import { signOut } from "@/actions/auth";
import { AddTodoForm } from "@/components/todos/add-todo-form";
import { TodoItem } from "@/components/todos/todo-item";
import { createClient } from "@/lib/server";

export default async function HomePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: todos } = await supabase
    .from("todos")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-xl font-semibold">My Todos</h1>
            <p className="mt-1 text-sm text-gray-600">
              Logged in as: <span className="font-medium">{user?.email}</span>
            </p>
          </div>

          <form action={signOut}>
            <button className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Sign Out
            </button>
          </form>
        </div>

        <div className="mb-6 rounded border border-gray-200 p-4">
          <AddTodoForm />
        </div>

        <div className="space-y-2">
          {todos && todos.length > 0 ? (
            todos.map((todo) => (
              <div key={todo.id} className="rounded border border-gray-200 p-3">
                <TodoItem
                  id={todo.id}
                  title={todo.title}
                  completed={todo.is_completed}
                />
              </div>
            ))
          ) : (
            <p className="rounded border border-gray-200 bg-gray-50 p-4 text-center text-sm text-gray-600">
              No todos yet. Add one above!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
