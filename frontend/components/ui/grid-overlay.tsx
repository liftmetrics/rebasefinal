export function GridOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden="true">
      <div className="mx-auto h-full max-w-[1200px] px-6 lg:px-8">
        <div className="grid-overlay__cols grid h-full grid-cols-4">
          <div className="grid-overlay__line" />
          <div className="grid-overlay__line" />
          <div className="grid-overlay__line" />
          <div />
        </div>
      </div>
    </div>
  );
}
