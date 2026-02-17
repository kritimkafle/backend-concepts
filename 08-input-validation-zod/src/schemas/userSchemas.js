/**
 * User Validation Schemas
 * 
 * Defines validation rules for user-related requests
 */

const { z } = require('zod');

// Password validation helper
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// Create user schema
const createUserSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: 'Name is required',
      })
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be less than 50 characters'),
    
    email: z
      .string({
        required_error: 'Email is required',
      })
      .email('Invalid email address'),
    
    password: passwordSchema,
    
    confirmPassword: z.string({
      required_error: 'Please confirm your password',
    }),
    
    age: z
      .number()
      .int('Age must be a whole number')
      .positive('Age must be positive')
      .max(150, 'Age seems invalid')
      .optional(),
    
    role: z
      .enum(['user', 'admin', 'moderator'], {
        errorMap: () => ({ message: 'Role must be user, admin, or moderator' }),
      })
      .default('user'),
    
    profile: z
      .object({
        bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
        website: z.string().url('Invalid website URL').optional(),
        social: z
          .object({
            twitter: z.string().optional(),
            github: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),
});

// Update user schema (all fields optional)
const updateUserSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid user ID format'),
  }),
  body: z.object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be less than 50 characters')
      .optional(),
    
    email: z
      .string()
      .email('Invalid email address')
      .optional(),
    
    age: z
      .number()
      .int()
      .positive()
      .max(150)
      .optional(),
    
    role: z.enum(['user', 'admin', 'moderator']).optional(),
    
    profile: z
      .object({
        bio: z.string().max(500).optional(),
        website: z.string().url().optional(),
      })
      .optional(),
  }),
});

// Get user by ID schema
const getUserSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid user ID format'),
  }),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  getUserSchema,
};
