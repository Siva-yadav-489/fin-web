import DottedBorder from "./dottedBorder";
import RevealText from "./revealText";
import RevealItem from "./revealItem";

export default function Comparison() {
  const metrics = [
    { title: "Decision Confidence", metric: "Limited Visibility", desc: "Planning based on historical reports and assumptions." },
    { title: "Customer Insight", metric: "Surveys & forecasts", desc: "Slow, static, and they are difficult to validate.g" },
    { title: "Validation Timing", metric: "After launch", desc: "Real customer behavior arrives when it's too late." },
    { title: "Business Risk", metric: "High-impact", desc: "Every rollout carries financial and operational risk." },
  ];
  return (
    <div className="my-80">
      <div className="grid grid-cols-4 w-full p-8 mb-20">
        {metrics.map((metric, idx) => (
          <RevealItem key={idx} index={idx}>
            <DottedBorder sides={["left"]} className=" hover:text-base-700!">
              <div className="px-4 space-y-2">
                <p className="text-sm text-light-primary">{metric.title}</p>
                <p className="text-3xl text-gold font-cirka-medium">
                  {metric.metric}
                </p>
                <p className="text-[13px] text-light-secondary mt-2">
                  {metric.desc}
                </p>
              </div>
            </DottedBorder>
          </RevealItem>
        ))}
      </div>
      <section className="space-y-28 font-cirka-medium text-center text-[32px] md:text-[4vw] lg:text-[48px] leading-none tracking-[-0.02em] max-w-200 mx-auto text-light-primary">
        {/* Old System Section */}
        <section>
          <p className="">
          Enterprises still make high-stakes decisions with incomplete behavioral foresight.
          </p>
        </section>

        {/* New System Section */}
        <section className="flex flex-col items-center gap-5.75">
          <p className="">
          Twinning Labs is the simulation layer for enterprise decisions.
          </p>
          <p className="text-[15px] text-gold font-haas-medium tracking-wide">
          Turn governed enterprise data into memory-grounded digital twins that let teams simulate customer, market, product, pricing, and operational decisions before committing in the real world.
          </p>
        </section>
      </section>
    </div>
  );
}
