"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSurveyStore } from "@/store/surveyStore";
import { foodSchema } from "@/schemas/surveySchemas";
import type { z } from "zod";

const foodCategories = [
  {
    title: "Rice Dishes",
    items: [
      "Saefood Friend Rice",
      "Chicken Friend Rice",
      "Restaurants Special Spicy Rice",
      "Chicken Biriyani",
      "Nasi Goreng",
    ],
  },
  {
    title: "Pasta",
    items: ["Chicken Pasta", "Restaurants Special Pasta", "Seafood Pasta"],
  },
  {
    title: "Chicken",
    items: [
      "Spicy Chiken (Thai Special)",
      "Hot Battered Chicken",
      "Chicken Black Curry",
      "Diced Chicken with Cashewnuts",
      "Chicken with Peanuts (Spices)",
      "Crispy Swweet and Sour",
      "Fried Chicken with Vegetable",
      "Fried Chicken with Oyster Source",
      "Diced Chicken with Dry Chilli",
    ],
  },
  {
    title: "Prawns",
    items: [
      "Prawns in Hot Garlic Source",
      "Sweet and Sour Prawns",
      "Prawns Butter Source",
      "Fried Prawns with Dry Chilli Cashewnut",
      "Spicy Prawns",
      "Batter Fried Prawns with Chips",
    ],
  },
  {
    title: "Cuttlefish",
    items: [
      "Hot Butter Cuttlefish",
      "Spicy Cuttlefish (Thai special)",
      "Cuttlefish with Saldari",
      "Fried Cuttlefish with Dry Chilli",
      "Fried Cuttlefish with Hot Garlic Source",
    ],
  },
  {
    title: "Pork",
    items: [
      "Pork with Hot Garlic Source",
      "Black Pepper Pork",
      "Pork Curry",
      "Fried Pork with Dry Red Chilli",
      "Crispy Sweet and Sour Pork",
      "Spicy Pork",
      "Suduru Pork",
      "Fried Pork with Onion Rings",
    ],
  },
  {
    title: "Devilled Corner",
    items: [
      "Devilled Chicken",
      "Devilled Susages",
      "Devilled Pork",
      "Devlied Prawns",
      "Devilled Cuttlefish",
    ],
  },
  {
    title: "Fish",
    items: [
      "Hot Butter Fish",
      "Fish Curry",
      "Sweet and Sour  Fish",
      "Fried Fish with Hot Garlic Source",
      "Fried Fish with Potato Chips and Salad",
    ],
  },
  {
    title: "Vegetables",
    items: [
      "Hot Butter Mushroom",
      "Fried Kang Kung with Garlick",
      "Boiled Vegetables",
      "French Fries (Chips)",
    ],
  },
] as const;

export default function Food() {
  const router = useRouter();
  const { food, setFood } = useSurveyStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof foodSchema>>({
    resolver: zodResolver(foodSchema),
    defaultValues: { food },
  });

  const onSubmit = (data: z.infer<typeof foodSchema>) => {
    setFood(data.food);
    router.push("/liquor");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Select Your Food Preferences
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
          {foodCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
                {category.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {category.items.map((item) => (
                  <label
                    key={item}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
                  >
                    <input
                      type="checkbox"
                      value={item}
                      {...register("food")}
                      defaultChecked={food.includes(item)}
                      className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          {errors.food && (
            <p className="text-red-600 text-center font-medium mt-6">
              {errors.food.message}
            </p>
          )}

          <div className="flex justify-center mt-10">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-lg text-lg transition"
            >
              Next → Liquor Selection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
