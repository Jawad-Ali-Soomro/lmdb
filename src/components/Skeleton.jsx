const Skeleton = ({ className = "" }) => {
  return <div className={`skeleton rounded-md ${className}`} />;
};

export const PosterCardSkeleton = ({ className = "" }) => {
  return (
    <Skeleton className={`aspect-[2/3] w-full rounded-xl ${className}`} />
  );
};

export const PosterRowSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-flow-col auto-cols-[45%] sm:auto-cols-[31%] md:auto-cols-[23%] lg:auto-cols-[19%] gap-3 sm:gap-4 md:gap-5 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <PosterCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const PosterGridSkeleton = ({ count = 20 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PosterCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const HeroSkeleton = () => {
  return (
    <div className="h-[70vh] sm:h-[80vh] md:h-[100vh] w-full relative overflow-hidden">
      <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/60 to-transparent" />
      <div className="flex flex-col sm:flex-row absolute z-10 gap-4 sm:gap-6 md:gap-10 bottom-4 sm:bottom-8 md:bottom-20 left-4 sm:left-8 md:left-20 right-4 sm:right-8 md:right-auto items-start sm:items-end">
        <Skeleton className="w-[120px] h-[180px] sm:w-[180px] sm:h-[270px] md:w-[250px] md:h-[375px] lg:w-[400px] lg:h-[600px] rounded-lg sm:rounded-xl md:rounded-[20px] flex-shrink-0" />
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 flex-1 w-full">
          <Skeleton className="h-8 sm:h-10 md:h-12 w-3/4" />
          <Skeleton className="h-4 w-full max-w-2xl" />
          <Skeleton className="h-4 w-5/6 max-w-2xl" />
          <Skeleton className="h-4 w-2/3 max-w-2xl" />
          <div className="flex gap-2 flex-wrap">
            <Skeleton className="h-[50px] sm:h-[55px] md:h-[60px] w-full sm:w-[180px] md:w-[200px] rounded-full" />
            <Skeleton className="h-[50px] sm:h-[55px] md:h-[60px] w-full sm:w-[180px] md:w-[200px] rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const RowSectionSkeleton = ({ count = 6 }) => {
  return (
    <div className="min-h-[70vh] sm:min-h-[80vh] md:h-[100vh] p-4 sm:p-8 md:p-12 lg:p-20 flex flex-col justify-center">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full items-start sm:items-center justify-between">
        <div className="flex gap-3 sm:gap-5 items-center">
          <Skeleton className="w-10 h-10 sm:w-12 sm:h-12 rounded-full" />
          <Skeleton className="h-7 sm:h-8 md:h-9 w-40 sm:w-52" />
        </div>
        <Skeleton className="w-full sm:w-[180px] md:w-[200px] h-[45px] sm:h-[50px] rounded-full" />
      </div>
      <div className="w-full mt-8 sm:mt-12 md:mt-16">
        <PosterRowSkeleton count={count} />
      </div>
    </div>
  );
};

export default Skeleton;
