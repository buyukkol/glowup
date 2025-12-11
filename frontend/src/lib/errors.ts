import { ApiError } from '@/lib/api';

export function getErrorMessage(err: unknown) {
  if (!err) return 'Something went wrong';
  if (typeof err === 'string') return err;
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return 'Something went wrong';
}
