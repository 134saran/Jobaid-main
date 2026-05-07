import { useState } from "react";
import { ArrowDown } from "lucide-react";

export default function ServicesSection() {

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const services = [
    {
      title: "IT",
      items: ["Development", "Testing", "Cloud", "Data Science", "AI/ML Engineer"],
    },
    {
      title: "Non-IT",
      items: ["Non Voice", "Voice", "Process Associate", "Medical Coding"],
    },
    {
      title: "Finance",
      items: ["Financial Analyst", "Equity Dealer", "Portfolio Manager", "Stock Market Analyst"],
    },
    {
      title: "Medical",
      items: ["Nursing"],
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-muted">
      <div className="container-custom max-w-3xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our Services
          </h2>
        </div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-xl shadow-soft border border-border"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-lg"
              >
                {service.title}
                <ArrowDown
                  className={`transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 space-y-2 text-muted-foreground">
                  {service.items.map((item, i) => (
                    <div key={i} className="hover:text-primary cursor-pointer">
                      • {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}