import { Reveal } from "@/components/ui/reveal";

export function BuildShowcase() {
  return (
    <section aria-label="Build showcase" className="theme-dark py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <div
            className="relative rounded-2xl overflow-hidden border border-edge"
            style={{ backgroundColor: "#111111" }}
          >
            <div className="grid md:grid-cols-2">
              {/* Before */}
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-edge">
                <span className="inline-block text-[11px] font-medium tracking-[0.08em] uppercase text-text-tertiary rounded-full border border-edge px-3 py-1 mb-8">
                  BEFORE
                </span>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{ backgroundColor: "#1A1A1A" }}
                >
                  {/* Placeholder metrics mimicking a slow site */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-text-tertiary">
                        Performance
                      </span>
                      <span className="text-[13px] font-mono text-[#ef4444]">
                        38
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "38%",
                          backgroundColor: "#ef4444",
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[13px] text-text-tertiary">
                        SEO
                      </span>
                      <span className="text-[13px] font-mono text-[#f59e0b]">
                        52
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "52%",
                          backgroundColor: "#f59e0b",
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[13px] text-text-tertiary">
                        LCP
                      </span>
                      <span className="text-[13px] font-mono text-[#ef4444]">
                        4.2s
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="p-8 md:p-12">
                <span className="inline-block text-[11px] font-medium tracking-[0.08em] uppercase text-accent rounded-full border border-accent/30 px-3 py-1 mb-8">
                  AFTER REBASE
                </span>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{ backgroundColor: "#1A1A1A" }}
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-text-tertiary">
                        Performance
                      </span>
                      <span className="text-[13px] font-mono text-[#22c55e]">
                        97
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "97%",
                          backgroundColor: "#22c55e",
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[13px] text-text-tertiary">
                        SEO
                      </span>
                      <span className="text-[13px] font-mono text-[#22c55e]">
                        98
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "98%",
                          backgroundColor: "#22c55e",
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[13px] text-text-tertiary">
                        LCP
                      </span>
                      <span className="text-[13px] font-mono text-[#22c55e]">
                        0.8s
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
