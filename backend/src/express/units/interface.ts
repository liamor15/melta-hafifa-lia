import { z } from 'zod';

export const ProductsSchema = z.object({
    id: z.string(),
    name: z.string(),
    category: z.string().optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    cost: z.number().optional(),
    stock: z.number().optional(),
    available: z.boolean().optional()
});

export type IProducts = z.infer<typeof ProductsSchema>;



