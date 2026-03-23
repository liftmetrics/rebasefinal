export function GridOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="mx-auto h-full max-w-[1200px] px-6 lg:px-8">
        <div className="grid h-full grid-cols-3 border-x border-edge-soft">
          <div className="border-r border-edge-soft" />
          <div className="border-r border-edge-soft" />
          <div />
        </div>
      </div>
    </div>
  );
}
