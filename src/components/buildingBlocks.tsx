import Image from "next/image";

export default function BuildingBlocks() {
  const largeCards = [
    {
      title: "Governed Enterprise Data",
      description:
        "Bring together CRM, transaction, behavioral, operational, and customer-context data into a governed foundation for enterprise simulations.",
      image: "/images/pay-in-6df544.png",
      imgAlign: "self-end",
      textAlign: "self-start",
    },
    {
      title: "Memory-Grounded Digital Twins",
      description:
        "Build digital twins that preserve behavioral memory, enabling repeatable simulations across customers, markets, and operations.",
      image: "/images/pay-out-6df544.png",
      imgAlign: "self-start",
      textAlign: "self-end",
    },
  ];

  const smallCards = [
    {
      title: "Decision Simulations",
      description:
        "Run product launches, pricing strategies, campaigns, risk scenarios, and operational decisions before committing in the real world.",
      icon: "/images/crypto-56586a.png",
    },
    {
      title: "Enterprise Integrations",
      description:
        "Connect CDPs, CRMs, commerce platforms, warehouses, and data lakes with guided integration workflows.",
      icon: "/images/virtual-accounts-56586a.png",
    },
    {
      title: "Research & Measurement",
      description:
        "Measure simulation quality through distributional fidelity, segment movement, and scenario-level behavior backed by research.",
      icon: "/images/swift-56586a.png",
    },
    {
      title: "Enterprise Trust",
      description:
        "Customer-cloud deployment, auditability, RBAC, and security designed for enterprise governance and technical diligence.",
      icon: "/images/wallet-56586a.png",
    },
  ];

  return (
    <section className="relative z-10 px-8 pt-40 md:-mt-85">
      {/* Header */}
      <div className="max-w-200 mb-32 mx-auto text-center">
        <p className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-5xl leading-[0.93] tracking-tight text-light-secondary">
        Built on governed data • Memory-grounded twins • Measured simulations
        </p>
        {/* <h2 className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-primary">
          Modular APIs designed to
          <br />
          compose.
        </h2> */}
        <p className="text-[15px] text-gold font-haas-medium tracking-wide">
        This comes directly from the recommended homepage proof line.
          </p>
      </div>

      {/* Large Cards Grid */}
      <div className="grid grid-cols-4">
        {largeCards.map((card, idx) => (
          <article
            key={idx}
            className="xl:col-span-2 p-8 flex flex-col gap-5 relative border border-dashed border-base-700 group overflow-hidden transition-colors duration-300 hover:border-gold-light/40"
          >
            {/* Hover Background Accent */}
            <div className="absolute inset-0 bg-gold-light/1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div
              className={`w-92 h-76 relative ${card.imgAlign} overflow-hidden max-w-full`}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="312px"
                className="object-cover transition-transform duration-700 ease-out"
              />
            </div>
            <div className={`flex flex-col gap-2 ${card.textAlign}`}>
              <h3 className="font-cirka-medium text-[44px] leading-12 tracking-[-0.02em] text-light-primary mt-2">
                {card.title}
              </h3>
              <p className="text-[13px] leading-5 text-light-secondary font-haas max-w-78">
                {card.description}
              </p>
            </div>
            {/* <DottedBoxSvg className="absolute w-full h-full inset-0 group-hover:stroke-gold-light stroke-base-700" /> */}
          </article>
        ))}
      </div>

      {/* Small Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-8">
        {smallCards.map((card, idx) => (
          <article
            key={idx}
            className="gap-30 p-8 flex flex-col relative overflow-hidden border-x border-t border-dashed border-[#3b3c18] group transition-colors duration-300 hover:border-gold-light/40"
          >
            {/* Hover Background Accent */}
            {/* <div className="absolute inset-0 bg-gold-light/1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" /> */}

            <div className="w-40 h-40 relative overflow-hidden">
              <Image
                src={card.icon}
                alt=""
                fill
                sizes="123px"
                className="object-cover transition-transform duration-500 ease-out"
              />
            </div>
            <div className="mt-auto flex flex-col gap-1.75">
              <h3 className="font-cirka-medium text-[32px] leading-7.5 tracking-[-0.02em] w-4/5 text-light-primary">
                {card.title}
              </h3>
              <p className="text-[13.6px] leading-4.75 text-light-secondary font-haas">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
