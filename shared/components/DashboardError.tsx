import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { Button } from './ui/button';

type Props = {
  message?: string;
  onRetry: () => void;
  isRetrying?: boolean;
};

export function DashboardError({ message, onRetry, isRetrying }: Props) {
  return (
    <div className='px-6 mt-4'>
      <Alert variant='destructive' className='max-w-3xl'>
        <AlertCircle className='h-4 w-4' />
        <AlertTitle>Unable to load tasks</AlertTitle>
        <AlertDescription className='mt-2'>
          {message ?? 'An unexpected error has occurred. Please try again.'}
        </AlertDescription>
        <div className='mt-4 flex gap-3'>
          <Button variant='destructive' onClick={onRetry} disabled={isRetrying}>
            {isRetrying ? 'Repeat...' : 'Try again'}
          </Button>
          <Button variant='outline' onClick={() => location.reload()}>
            Reload page
          </Button>
        </div>
      </Alert>
    </div>
  );
}
