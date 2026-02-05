// src/components/common/Skeleton.tsx
interface SkeletonProps {
  type?: 'card' | 'text' | 'image' | 'button';
  count?: number;
  className?: string;
}

export default function Skeleton({ 
  type = 'text', 
  count = 1,
  className = '' 
}: SkeletonProps) {
  const skeletons = Array.from({ length: count });

  if (type === 'card') {
    return (
      <div className={`space-y-3 ${className}`}>
        {skeletons.map((_, i) => (
          <div key={i} className="bg-gray-200 animate-pulse rounded-xl p-6">
            <div className="h-48 bg-gray-300 rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'image') {
    return (
      <div className={`bg-gray-200 animate-pulse rounded-lg ${className}`}>
        <div className="w-full h-full"></div>
      </div>
    );
  }

  if (type === 'button') {
    return (
      <div className={`bg-gray-200 animate-pulse rounded-lg h-10 ${className}`}></div>
    );
  }

  // Default text skeleton
  return (
    <div className={`space-y-2 ${className}`}>
      {skeletons.map((_, i) => (
        <div key={i} className="flex items-center space-x-2">
          <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
        </div>
      ))}
    </div>
  );
}