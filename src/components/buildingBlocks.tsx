import Image from "next/image";

export default function BuildingBlocks() {
  const largeCards = [
    {
      title: "Pay in",
      description:
        "Collect funds globally via bank transfers, wires, and stablecoins. Pay-ins settle directly into virtual accounts or wallets with real-time visibility.",
      image: "/images/pay-in-6df544.png",
      imgAlign: "self-end",
      textAlign: "self-start",
    },
    {
      title: "Pay out",
      description:
        "Send payouts to bank accounts and rails across 40+ countries. Support bulk payouts, automated workflows, and stablecoin to fiat ramps.",
      image: "/images/pay-out-6df544.png",
      imgAlign: "self-start",
      textAlign: "self-end",
    },
  ];

  const smallCards = [
    {
      title: "Pay In & Out With Crypto",
      description:
        "Accept crypto payments directly from leading exchanges. No wallets or manual transfers required for seamless crypto transactions.",
      icon: "/images/crypto-56586a.png",
    },
    {
      title: "International Virtual Accounts",
      description:
        "Issue multi-currency virtual accounts for collections and treasury. Available in USD, AED, EUR, and INR with flexible structures.",
      icon: "/images/virtual-accounts-56586a.png",
    },
    {
      title: "Named USD SWIFT",
      description:
        "Receive and send international USD wires through SWIFT accounts in your entity name, improving reconciliation and counterparty trust.",
      icon: "/images/swift-56586a.png",
    },
    {
      title: "Wallet as a Service",
      description:
        "Launch fiat and stablecoin wallets via API or white-labeled app with built-in compliance and transaction control.",
      icon: "/images/wallet-56586a.png",
    },
  ];

  return (
    <section className="relative z-10 px-8 pt-40 md:-mt-85">
      {/* Header */}
      <div className="max-w-176 mb-32 mx-auto text-center">
        <p className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-secondary">
          The building blocks
        </p>
        <h2 className="font-cirka-medium text-[40px] md:text-[4.5vw] lg:text-[64px] leading-[0.93] tracking-tight text-light-primary">
          Modular APIs designed to
          <br />
          compose.
        </h2>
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
