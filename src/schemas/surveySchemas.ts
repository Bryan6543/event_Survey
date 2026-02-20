import { z } from 'zod';

// Name selection schema
export const nameSchema = z.object({
  name: z.string().min(1, 'Please select your name'),
});

// Food selection schema (multi-select checkboxes, at least one required)
export const foodSchema = z.object({
  food: z.array(z.string()).min(1, 'Select at least one food item'),
});

// Liquor selection schema (array of objects: name + quantity, at least one required)
export const liquorSchema = z.object({
  selections: z
    .array(
      z.object({
        name: z.string().min(1, 'Drink name is required'),
        quantity: z
          .number()
          .int('Quantity must be a whole number')
          .min(1, 'Quantity must be at least 1'),
      })
    )
    .min(1, 'Please select at least one drink'),
});

// Type exports (optional but very useful for TypeScript safety)
export type NameInput = z.infer<typeof nameSchema>;
export type FoodInput = z.infer<typeof foodSchema>;
export type LiquorInput = z.infer<typeof liquorSchema>;