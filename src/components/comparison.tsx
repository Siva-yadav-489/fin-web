import DottedBorder from "./dottedBorder";

export default function Comparison() {
  const metrics = [
    { title: "Settlement time", metric: "<60 min", desc: "Real-time network" },
    { title: "Total cost", metric: "0.01-0.3%", desc: "All-in pricing" },
    { title: "Availability", metric: "24/7/365", desc: "Always on" },
    { title: "Routing", metric: "Direct", desc: "No intermediaries" },
  ];
  return (
    <div className="my-80">
      <div className="grid grid-cols-4 w-full p-8 mb-20">
        {metrics.map((metric, idx) => (
          <DottedBorder
            key={idx}
            sides={["left"]}
            className=" hover:text-base-700!"
          >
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
        ))}
      </div>
      <section className="space-y-28 font-cirka-medium text-center text-[32px] md:text-[4vw] lg:text-[48px] leading-none tracking-[-0.02em] max-w-175 mx-auto text-light-primary">
        {/* Old System Section */}
        <section>
          <p className="">
            The old system moves your
            <br />
            payment between banks, each
            <br />
            adding fees and delay.
          </p>
        </section>

        {/* New System Section */}
        <section className="flex flex-col items-center gap-5.75">
          <p className="">
            Fin is the new financial infrastructure.
            <br />
            One network. Transparent pricing.
            <br />
            Settlement in minutes.
          </p>
          <p className="text-[15px] text-gold font-haas-medium tracking-wide">
            0.006% of global GDP flows through Fin. So far.
          </p>
        </section>
      </section>
    </div>
  );
}
