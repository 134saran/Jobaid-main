import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const offerLetters = [
  "/offerletters/offer4.jpeg",
  "/offerletters/offer2.jpeg",
  "/offerletters/offer3.jpeg",
  "/offerletters/offer1.jpeg",
  "/offerletters/offer5.jpeg",
  "/offerletters/offer6.jpeg",
  "/offerletters/offer7.jpeg",
  "/offerletters/offer9.jpeg",
  "/offerletters/offre8.jpeg",



];

export default function AchievementsPage() {
  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % offerLetters.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % offerLetters.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? offerLetters.length - 1 : prev - 1
    );
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-muted">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full mb-4">
            Our Achievements
          </span>

          <h1 className="heading-1 text-foreground mb-6">
            Candidate <span className="text-gradient">Success Stories</span>
          </h1>

          <p className="text-lg text-muted-foreground">
            We take pride in helping professionals achieve their career goals.
            Here are some of the offer letters received by candidates placed
            through our recruitment services.
          </p>
        </div>
      </section>

      {/* Offer Letter Slider */}
      <section className="section-padding bg-background">
        <div className="container-custom">

          <h2 className="heading-2 text-center text-foreground mb-10">
            Candidate Offer Letters
          </h2>

          <div className="relative max-w-4xl mx-auto">

            {/* Image */}
            <div className="overflow-hidden rounded-2xl shadow-xl max-w-xl mx-auto">
              <img
                src={offerLetters[current]}
                alt="Offer Letter"
                className="w-full  h-85 object-cover transition-all duration-700"
              />
            </div>

            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-primary hover:text-white transition"
            >
              ❮
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-primary hover:text-white transition"
            >
              ❯
            </button>

            {/* Dots */}
            <div className="flex justify-center mt-6 gap-3">
              {offerLetters.map((_, index) => (
                <div
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 w-3 rounded-full cursor-pointer ${
                    current === index
                      ? "bg-primary"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Want Your Offer Letter Next?
          </h2>

          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Let us help you find the perfect job opportunity and advance your
            career with top companies.
          </p>

          <Button variant="cta" size="xl" asChild>
            <Link to="/job-seekers">
              Apply Now <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}