"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useSurveyStore } from "@/store/surveyStore";

export default function Summary() {
  const router = useRouter();
  const { name, food, liquor, isEditing, reset } = useSurveyStore();

  // Optional: redirect if no name (someone tried to access /summary directly)
  useEffect(() => {
    if (!name) {
      router.replace("/");
    }
  }, [name, router]);

  const handleSubmit = async () => {
    const { error } = await supabase
      .from("responses")
      .upsert(
        {
          name,           // unique key
          food,
          liquor,
          // desserts removed
          // created_at auto on insert
          // updated_at can be added later if needed
        },
        {
          onConflict: "name",
          ignoreDuplicates: false, // overwrite existing row
        }
      );

    if (error) {
      console.error("Upsert error:", error);
      alert("Error saving: " + error.message);
      return;
    }

    alert(isEditing ? "Response updated!" : "Response saved!");
    reset();
    router.push("/");
  };

  const handleEdit = () => {
    router.push("/food");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-8">
          Summary for {name || "Guest"}
        </h1>

        <div className="space-y-6">
          {/* Food */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Food</h2>
            <p className="text-gray-700">
              {food.length > 0 ? food.join(", ") : "None selected"}
            </p>
          </div>

          {/* Liquor */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Liquor / Drinks
            </h2>
            {liquor.length > 0 ? (
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                {liquor.map((item) => (
                  <li key={item.name}>
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-700">None selected</p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <button
            onClick={handleEdit}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
          >
            ← Edit Selections
          </button>

          <button
            onClick={handleSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
          >
            {isEditing ? "Update Response" : "Submit Response"}
          </button>
        </div>
      </div>
    </div>
  );
}