'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from './FormField';

export function SettingsForm() {
  const [name, setName] = useState('User Random');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ name: false, password: false });

  const isNameValid = name.trim().length >= 4;
  const isPasswordValid = password.length >= 8 && password.length <= 12;

  return (
    <div className="w-full rounded-lg space-y-6">
      <FormField
        id="name"
        label="Name"
        placeholder="Enter name"
        value={name}
        error={touched.name && !isNameValid ? 'Name must be at least 4 characters' : undefined}
        onChange={setName}
        onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
      />

      <FormField
        id="password"
        label="Password"
        placeholder="Enter password"
        type="password"
        value={password}
        helper="Your password is between 8 and 12 characters"
        error={
          touched.password && !isPasswordValid
            ? 'Password must be between 8 and 12 characters'
            : undefined
        }
        onChange={setPassword}
        onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
      />

      <div className="flex justify-end">
        <Button className="w-full sm:w-auto bg-main-green font-bold text-xs text-white px-32 py-2 rounded-md hover:bg-[#5fb679] active:scale-95 transition">
          Save
        </Button>
      </div>
    </div>
  );
}
