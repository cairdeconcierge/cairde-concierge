"use client";

import { useActionState, useEffect, useRef } from "react";
import { createReview, type ReviewFormState } from "./review-actions";

const inputClass =
  "w-full rounded-[8px] border border-[#E5E7EB] px-[12px] py-[10px] text-[14px] text-[#1C2A38] outline-none focus:border-[#5B805F]";

export default function ReviewForm() {
  const [state, formAction, pending] = useActionState<ReviewFormState, FormData>(
    createReview,
    {}
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="bg-white rounded-[12px] border border-[#E5E7EB] p-[20px] space-y-[16px]"
    >
      <h2 className="text-[16px] font-semibold text-[#1C2A38]">Add a review</h2>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <label className="block text-[14px] text-[#43586C]">
          Name
          <input name="name" required className={`${inputClass} mt-[6px]`} placeholder="Mary O." />
        </label>
        <label className="block text-[14px] text-[#43586C]">
          Relation / location (optional)
          <input
            name="relation"
            className={`${inputClass} mt-[6px]`}
            placeholder="Daughter of a client, Rathmines"
          />
        </label>
      </div>

      <label className="block text-[14px] text-[#43586C]">
        Review
        <textarea name="quote" required rows={4} className={`${inputClass} mt-[6px]`} />
      </label>

      <div className="flex flex-wrap items-end gap-[16px]">
        <label className="block text-[14px] text-[#43586C]">
          Rating
          <select name="rating" defaultValue="5" className={`${inputClass} mt-[6px] w-[100px]`}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} ★
              </option>
            ))}
          </select>
        </label>
        <label className="block text-[14px] text-[#43586C]">
          Order (lower shows first)
          <input
            name="sort_order"
            type="number"
            defaultValue={0}
            className={`${inputClass} mt-[6px] w-[120px]`}
          />
        </label>
        <label className="flex items-center gap-[8px] pb-[10px] text-[14px] text-[#43586C]">
          <input name="published" type="checkbox" defaultChecked />
          Show on website
        </label>
      </div>

      {state.error && <p className="text-[14px] text-[#D92D20]">{state.error}</p>}
      {state.ok && <p className="text-[14px] text-[#5B805F]">Review saved.</p>}

      <button
        type="submit"
        disabled={pending}
        className="h-[40px] px-[20px] rounded-[8px] bg-[#5B805F] text-white text-[14px] disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save review"}
      </button>
    </form>
  );
}
