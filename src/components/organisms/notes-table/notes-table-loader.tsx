// ATOMS
import { Skeleton } from '@/components/atoms/skeleton';

const NotesTableLoader = () => {
  return (
    <div className='flex flex-col gap-4'>
      {/* Search skeleton */}
      <Skeleton className='h-9 w-full max-w-sm' />
      {/* Header and row skeletons */}
      <div className='flex flex-col gap-2'>
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-12 w-full' />
        <Skeleton className='h-12 w-full' />
        <Skeleton className='h-12 w-full' />
      </div>
    </div>
  );
};

export default NotesTableLoader;
