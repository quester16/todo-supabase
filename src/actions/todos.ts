"use server";

import { createClient } from "@/lib/server";
import { revalidatePath } from "next/cache";

export async function createTodo(prevData: any, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated!" };
  }

  const title = formData.get("title") as string;

  if (!title.trim()) {
    return { error: "Title is required!" };
  }

  const { error } = await supabase
    .from("todos")
    .insert({ title, user_id: user.id, is_completed: false });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");

  return { success: true };
}

export async function toggleIsCompleted(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated!" };
  }

  const { data: todo } = await supabase
    .from("todos")
    .select("is_completed")
    .eq("id", id)
    .single();

  if (!todo) {
    return { error: "Not found!" };
  }

  const { error } = await supabase
    .from("todos")
    .update({ is_completed: !todo.is_completed })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");

  return { success: true };
}

export async function deleteTodo(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("todos").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");

  return { success: true };
}
