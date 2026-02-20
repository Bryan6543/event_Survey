"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSurveyStore } from "@/store/surveyStore";
import { supabase } from "@/lib/supabase";
import { nameSchema } from "@/schemas/surveySchemas";
import type { z } from "zod";

const names = [
  "Bryan",
  "Wincognito",
  "Lin Chin Chon",
  "Big Fat Booty Guy",
  "Muslim Mohideen",
  "Test User",
];

interface Response {
  name: string;
  food: string[];
  liquor: { name: string; quantity: number }[]; // updated type
}

export default function Home() {
  const router = useRouter();
  const { setName, setFood, setLiquor, setIsEditing, reset } = useSurveyStore();
  const [hasExisting, setHasExisting] = useState(false);
  const [selectedName, setSelectedName] = useState("");
  const [responses, setResponses] = useState<Response[]>([]);
  const [loadingResponses, setLoadingResponses] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof nameSchema>>({
    resolver: zodResolver(nameSchema),
  });

  useEffect(() => {
    const fetchResponses = async () => {
      setLoadingResponses(true);
      const { data, error } = await supabase
        .from("responses")
        .select("name, food, liquor")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching responses:", error);
      } else {
        setResponses((data || []) as Response[]);
      }
      setLoadingResponses(false);
    };

    fetchResponses();
  }, []);

  const checkExisting = async (name: string) => {
    const { data } = await supabase
      .from("responses")
      .select("*")
      .eq("name", name)
      .single();

    if (data) {
      setHasExisting(true);
      setFood(data.food || []);
      setLiquor(data.liquor || []);
      setIsEditing(true);
    } else {
      setHasExisting(false);
      reset();
    }
    setName(name);
  };

  const onSubmit = () => {
    router.push("/food");
  };

  const handleEdit = () => {
    setIsEditing(true);
    router.push("/food");
  };

  return (
    <div className="m-auto">
      <div className="text-center p-10 flex flex-col gap-10 justify-center items-center">
        <div className="text-white">
          <h1 className="font-black text-4xl">Event Planner</h1>
          <h3>Lunch/Booze Day</h3>
        </div>

        {/* Name selection */}
        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow mb-10">
          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="block text-lg font-medium mb-2">
              Select your name:
            </label>
            <select
              {...register("name")}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedName(val);
                if (val) checkExisting(val);
              }}
              className="w-full p-3 border rounded mb-4 text-lg"
            >
              <option value="">Select your name please</option>
              {names.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {errors.name && (
              <p className="text-red-500 mb-2">{errors.name.message}</p>
            )}

            {selectedName && (
              <button
                type="submit"
                className="w-full bg-gray-600 text-white p-3 rounded-lg text-lg hover:bg-gray-300 hover:text-black transition"
              >
                {hasExisting ? "View / Edit Your Picks" : "Start Selecting"}
              </button>
            )}

            {hasExisting && (
              <button
                type="button"
                onClick={handleEdit}
                className="w-full bg-gray-500 text-white p-3 rounded-lg text-lg hover:bg-gray-200 hover:text-black transition mt-3"
              >
                Edit My Response
              </button>
            )}
          </form>
        </div>

        {/* Everyone's selections */}
        <div className="w-full max-w-4xl bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            What Everyone Picked So Far
          </h2>

          {loadingResponses ? (
            <p className="text-center text-gray-500">Loading responses...</p>
          ) : responses.length === 0 ? (
            <p className="text-center text-gray-500">
              No one has submitted yet — be the first! 🍻
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Food</th>
                    <th className="p-3 text-left">Liquor</th>
                  </tr>
                </thead>
                <tbody>
                  {responses.map((resp) => (
                    <tr key={resp.name} className="border-t hover:bg-gray-50">
                      <td className="p-3 font-medium">{resp.name}</td>
                      <td className="p-3">{resp.food?.join(", ") || "—"}</td>
                      <td className="p-3">
                        {resp.liquor
                          ?.map((item) => `${item.name} × ${item.quantity}`)
                          .join(", ") || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-8 text-white">
          <table className="mx-auto text-left">
            <tbody>
              <tr>
                <td className="pr-4 font-medium">Date:</td>
                <td>02/21/2026</td>
              </tr>
              <tr>
                <td className="pr-4 font-medium">Time:</td>
                <td>After 12 PM</td>
              </tr>
              <tr>
                <td className="pr-4 font-medium">Venue:</td>
                <td>Win/Lin Apartment</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
