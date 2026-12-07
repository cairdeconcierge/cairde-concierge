"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { requireAdmin } from "@/utils/supabase/authz";

export type ReviewFormState = {
  error?: string;
  ok?: boolean;
};

function refresh() {
  revalidatePath("/admin/reviews");
  revalidatePath("/");
}

export async function createReview(
  _prevState: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim();
  const relation = String(formData.get("relation") ?? "").trim() || null;
  const rating = Number(formData.get("rating") ?? 5);
  const sortOrder = Number(formData.get("sort_order") ?? 0) || 0;
  const published = formData.get("published") === "on";

  if (!name || !quote) {
    return { error: "Name and review text are required." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Rating must be between 1 and 5." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("reviews").insert({
    name,
    quote,
    relation,
    rating,
    sort_order: sortOrder,
    published,
  });

  if (error) return { error: error.message };

  refresh();
  return { ok: true };
}

export async function setReviewPublished(id: string, published: boolean) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("reviews")
    .update({ published })
    .eq("id", id);

  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteReview(id: string) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("reviews").delete().eq("id", id);

  if (error) throw new Error(error.message);
  refresh();
}
