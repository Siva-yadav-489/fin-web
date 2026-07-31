import React from "react";
import Image from "next/image";
import RevealText from "./revealText";
import RevealItem from "./revealItem";

export default function Regulated() {
  const countries = [
    {
      name: "Customer-Cloud Deployment",
      status: "Your data stays within your cloud environment, giving teams full control over security, governance, and compliance.",
      bgImage: "/enterprise/cloud-deployment.png",
      flagImage: "/images/uae-flag.svg",
    },
    {
      name: "Enterprise Governance",
      status: "Workspace isolation, RBAC, audit trails, and controlled simulation workflows built for enterprise operations.",
      bgImage: "/enterprise/enterprise-governance.png",
      flagImage: "/images/usa-flag.svg",
    },
  ];

  return (
    <section
      id="regulated"
      className="bg-base-100 text-dark-primary grid grid-cols-1 xl:grid-cols-4 gap-8 py-30 px-8"
    >
      {/* Regulated Info */}
      <div className="xl:col-span-1 py-12 pr-0 xl:pr-24">
        <h2 className="font-cirka-medium text-[64px] leading-[0.93] tracking-tight text-dark-primary mb-3.75">
          <RevealText text={"Governed.\nMeasurable.\nEnterprise-ready."} />
        </h2>
        <p className="text-[13.6px] leading-4.75 text-dark-secondary font-haas">
        From customer-cloud deployment and governed enterprise data to auditability and measurable simulations, every layer is designed for enterprise confidence.
        </p>
      </div>

      {/* Regulated Cards Grid */}
      <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {countries.map((country, idx) => (
          <RevealItem
            key={idx}
            index={idx}
            className="relative h-132.5 overflow-hidden flex flex-col justify-end p-8 group cursor-pointer"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={country.bgImage}
                alt={country.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent z-10" />

            {/* Content Details */}
            <div className="relative z-20 text-light-primary">
              {/* <div className="relative w-12 h-12 mb-5.75">
                <Image
                  src={country.flagImage}
                  alt={`${country.name} flag`}
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div> */}
              <h3 className="font-cirka-medium text-[38px] leading-10 text-light-primary mb-2">
                {country.name}
              </h3>
              <p className="text-[13px] leading-4.75 text-light-primary font-haas">
                {country.status}
              </p>
            </div>
          </RevealItem>
        ))}
      </div>
    </section>
  );
}
