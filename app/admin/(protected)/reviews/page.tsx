import { getAllReviewsAdmin } from "@/utils/supabase/admin-queries";
import { deleteReview, setReviewPublished } from "../../review-actions";
import ReviewForm from "../../ReviewForm";

export default async function AdminReviewsPage() {
  const reviews = await getAllReviewsAdmin();

  return (
    <div className="space-y-[24px]">
      <h1 className="text-[24px] font-semibold text-[#1C2A38]">Reviews</h1>

      <ReviewForm />

      <div className="bg-white rounded-[12px] border border-[#E5E7EB] divide-y divide-[#E5E7EB]">
        {reviews.length === 0 && (
          <p className="p-[20px] text-[14px] text-[#43586C]">No reviews yet.</p>
        )}
        {reviews.map((review) => (
          <div key={review.id} className="p-[16px] flex items-start justify-between gap-[16px]">
            <div className="min-w-0">
              <p className="text-[15px] font-medium text-[#1C2A38]">
                {review.name}
                {review.relation && (
                  <span className="font-normal text-[#43586C]"> · {review.relation}</span>
                )}
              </p>
              <p className="text-[13px] text-[#43586C]">
                <span className={review.published ? "text-[#5B805F]" : "text-[#B7791F]"}>
                  {review.published ? "Live" : "Hidden"}
                </span>{" "}
                · {"★".repeat(review.rating)} · order {review.sort_order}
              </p>
              <p className="mt-[6px] text-[14px] text-[#43586C] line-clamp-3">{review.quote}</p>
            </div>
            <div className="flex items-center gap-[12px] shrink-0">
              <form
                action={async () => {
                  "use server";
                  await setReviewPublished(review.id, !review.published);
                }}
              >
                <button type="submit" className="text-[14px] text-[#5B805F]">
                  {review.published ? "Hide" : "Publish"}
                </button>
              </form>
              <form
                action={async () => {
                  "use server";
                  await deleteReview(review.id);
                }}
              >
                <button type="submit" className="text-[14px] text-[#D92D20]">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
