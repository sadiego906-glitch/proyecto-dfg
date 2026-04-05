import AnimatedCounter from "@/components/shared/AnimatedCounter";
import { TRUST_METRICS } from "@/lib/mock-data";

export default function TrustBar() {
  return (
    <section
      aria-label="Métricas de confianza DFG"
      className="bg-[#111111] border-y border-[#D72323]"
    >
      <div className="container-dfg py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D72323]/30">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center text-center px-4"
            >
              <span
                className="text-[#D72323] font-black text-4xl md:text-5xl leading-none mb-2"
                style={{ fontFamily: "'Now', sans-serif" }}
              >
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </span>
              <span className="text-[#7A7A7A] text-xs uppercase tracking-[0.1em]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
