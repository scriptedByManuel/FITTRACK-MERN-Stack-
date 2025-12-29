const SkeletonWorkoutCard = () => {
  return (
    <div className="overflow-hidden border-none shadow-xl rounded-xl bg-card animate-pulse">
      {/* Top bar */}
      <div className="h-2 bg-muted w-full" />

      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        {/* Title */}
        <div className="h-6 w-40 rounded bg-muted" />

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-muted" />
          <div className="h-8 w-8 rounded-full bg-muted" />
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-6 space-y-4">
        <div className="flex items-center gap-6">
          {/* Load */}
          <div className="space-y-2">
            <div className="h-3 w-10 rounded bg-muted" />
            <div className="h-5 w-20 rounded bg-muted" />
          </div>

          {/* Reps */}
          <div className="space-y-2">
            <div className="h-3 w-10 rounded bg-muted" />
            <div className="h-5 w-14 rounded bg-muted" />
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t flex items-center justify-between">
          <div className="h-3 w-24 rounded bg-muted" />
          <div className="h-4 w-4 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonWorkoutCard;
