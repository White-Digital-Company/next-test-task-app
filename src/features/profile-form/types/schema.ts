import z from 'zod'

export const formSchema = z.object({
  username: z.string().min(2, {
    message: 'Username must be at least 2 characters.',
  }),
  password: z
    .string()
    .min(4, {
      message: 'Password must be between 4 and 12 characters.',
    })
    .max(12, {
      message: 'Password must be between 4 and 12 characters.',
    }),
})
