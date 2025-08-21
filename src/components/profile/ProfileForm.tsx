'use client';

import { useForm } from 'react-hook-form';
import { Button, Input } from '@/components/ui';

type FormData = {
  name: string;
  password: string;
};

export function ProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log('Submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <Input
        id="name"
        label="Name"
        defaultValue="User Random"
        placeholder="Enter name"
        {...register('name', { required: true })}
        aria-invalid={!!errors.name}
      />

      <Input
        id="password"
        type="password"
        label="Password"
        placeholder="Enter password"
        description="Your password is between 4 and 12 characters"
        {...register('password', {
          required: true,
          minLength: 4,
          maxLength: 12,
        })}
        aria-invalid={!!errors.password}
      />

      <Button type="submit" className="ml-auto max-w-[272px] w-full">
        Save
      </Button>
    </form>
  );
}
