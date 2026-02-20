'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSurveyStore } from '@/store/surveyStore';
import { liquorSchema } from '@/schemas/surveySchemas';
import type { z } from 'zod';

const predefinedDrinks = [
  'Brewzer 12.5%',
  'Wild Apple 8.8%',
  'Calsbery Special 8.8%',
  'Guinness',
  'Lion Strong 8.8%',
  'Lion Lager 4.8%',
  'Carlsberg Special Brew 8.8%',
  'Three Coins Lager',
  'Bison XXXTRA Strong',
];

export default function Liquor() {
  const router = useRouter();
  const { name, liquor, setLiquor } = useSurveyStore();

  const [customDrink, setCustomDrink] = useState('');
  const [customQuantity, setCustomQuantity] = useState<number | ''>('');

  useEffect(() => {
    if (!name) {
      router.replace('/');
    }
  }, [name, router]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isValid, isSubmitting },
  } = useForm<z.infer<typeof liquorSchema>>({
    resolver: zodResolver(liquorSchema),
    defaultValues: {
      selections: liquor || [],
    },
    mode: 'onChange',
  });

  const selections = watch('selections') || [];

  // Re-validate whenever selections change
  useEffect(() => {
    trigger('selections');
  }, [selections, trigger]);

  // Sync store → form when liquor changes (edit / back navigation)
  useEffect(() => {
    setValue('selections', liquor || [], { shouldValidate: true });
    trigger('selections');
  }, [liquor, setValue, trigger]);

  const onSubmit = (data: z.infer<typeof liquorSchema>) => {
    let final = [...data.selections];

    if (customDrink.trim() && customQuantity && customQuantity >= 1) {
      final = [
        ...final,
        { name: customDrink.trim(), quantity: Number(customQuantity) },
      ];
      setCustomDrink('');
      setCustomQuantity('');
    }

    setLiquor(final);
    router.push('/summary');
  };

  const handleToggle = (drinkName: string, checked: boolean) => {
    let current = selections.filter((s) => s.name !== drinkName);

    if (checked) {
      current = [...current, { name: drinkName, quantity: 1 }];
    }

    setValue('selections', current, { shouldValidate: true });
    trigger('selections');
  };

  const handleQuantityChange = (drinkName: string, newQty: number) => {
    const updated = selections.map((s) =>
      s.name === drinkName ? { ...s, quantity: Math.max(1, newQty) } : s
    );
    setValue('selections', updated, { shouldValidate: true });
    trigger('selections');
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-8">Select Your Drinks</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Predefined drinks */}
          <div className="space-y-4">
            {predefinedDrinks.map((item) => {
              const isSelected = selections.some((s) => s.name === item);
              const qty = selections.find((s) => s.name === item)?.quantity || 1;

              return (
                <div
                  key={item}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition"
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => handleToggle(item, e.target.checked)}
                      className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-800">{item}</span>
                  </div>

                  {isSelected && (
                    <div className="flex items-center space-x-2">
                      <label className="text-sm text-gray-600">Qty:</label>
                      <input
                        type="number"
                        min="1"
                        value={qty}
                        onChange={(e) => handleQuantityChange(item, Number(e.target.value))}
                        className="w-16 p-1 border rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Custom drink */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Don't see your drink? Add it here</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="e.g. Lion Stout, Arrack, Heineken..."
                value={customDrink}
                onChange={(e) => setCustomDrink(e.target.value)}
                className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                min="1"
                placeholder="Quantity"
                value={customQuantity}
                onChange={(e) => setCustomQuantity(e.target.value ? Number(e.target.value) : '')}
                className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Error message */}
          {errors.selections && (
            <p className="text-red-600 text-center font-medium bg-red-50 p-3 rounded">
              {errors.selections.message || 'Please select at least one drink'}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className={`w-full py-3 px-6 rounded-lg text-lg font-semibold transition mt-6 ${
              isValid && !isSubmitting
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-gray-400 text-gray-700 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Saving...' : 'Next → Summary'}
          </button>
        </form>
      </div>
    </div>
  );
}