import { Label } from '@radix-ui/react-label';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  type?: string;
  placeholder?: string;
  error?: string;
  helper?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export function FormField({
  id,
  label,
  value,
  type = 'text',
  placeholder,
  error,
  helper,
  onChange,
  onBlur,
}: FormFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold text-additionall-gray">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        className={cn('mt-1 p-6 bg-white border-[#CCCCCC]')}
      />
      <p className={cn('text-xs mt-1', error ? 'text-red-500' : 'text-additionall-gray')}>
        {error || helper}
      </p>
    </div>
  );
}
