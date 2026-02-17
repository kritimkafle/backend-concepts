/**
 * Product Validation Schemas
 * 
 * Demonstrates query parameter validation
 */

const { z } = require('zod');

// List products query schema
const listProductsSchema = z.object({
  query: z.object({
    page: z
      .string()
      .transform(Number)
      .pipe(z.number().int().positive())
      .optional()
      .default('1'),
    
    limit: z
      .string()
      .transform(Number)
      .pipe(z.number().int().min(1).max(100))
      .optional()
      .default('10'),
    
    category: z
      .enum(['electronics', 'clothing', 'books', 'home'])
      .optional(),
    
    minPrice: z
      .string()
      .transform(Number)
      .pipe(z.number().nonnegative())
      .optional(),
    
    maxPrice: z
      .string()
      .transform(Number)
      .pipe(z.number().positive())
      .optional(),
    
    sort: z
      .enum(['name', 'price', 'createdAt'])
      .optional()
      .default('createdAt'),
    
    order: z
      .enum(['asc', 'desc'])
      .optional()
      .default('desc'),
    
    search: z
      .string()
      .min(1)
      .max(100)
      .optional(),
  }).refine(
    (data) => {
      if (data.minPrice && data.maxPrice) {
        return data.minPrice <= data.maxPrice;
      }
      return true;
    },
    {
      message: 'minPrice must be less than or equal to maxPrice',
      path: ['minPrice'],
    }
  ),
});

// Create product schema
const createProductSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, 'Product name is required')
      .max(200, 'Product name is too long'),
    
    description: z
      .string()
      .max(2000, 'Description is too long')
      .optional(),
    
    price: z
      .number()
      .positive('Price must be positive')
      .multipleOf(0.01, 'Price can have at most 2 decimal places'),
    
    category: z.enum(['electronics', 'clothing', 'books', 'home']),
    
    stock: z
      .number()
      .int('Stock must be a whole number')
      .nonnegative('Stock cannot be negative')
      .default(0),
    
    tags: z
      .array(z.string().min(1).max(30))
      .max(10, 'Maximum 10 tags allowed')
      .optional()
      .default([]),
    
    specifications: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .optional(),
  }),
});

module.exports = {
  listProductsSchema,
  createProductSchema,
};
