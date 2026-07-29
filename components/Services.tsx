import Link from "next/link";

import Container from "./Container";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function Services() {
  const services = [
    "Bathrooms",
    "Wet Rooms",
    "Wall Tiling",
    "Floor Tiling",
    "Kitchen Splashbacks",
    "Large Format Tiles",
  ];

  return (
    <Section className="bg-white">
      <Container>
        <SectionHeader
          eyebrow="Our Services"
          title="Professional Tiling Services"
          description="From modern bathrooms to large-format porcelain flooring, every job is completed with precision, care and attention to detail."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-[#B08D57] hover:shadow-lg"
            >
              <div className="mb-5 h-1 w-12 rounded bg-[#B08D57]" />

              <h3 className="mb-3 font-serif text-2xl text-[#1F1F1F]">
                {service}
              </h3>

              <p className="leading-7 text-gray-600">
                High-quality installation completed with precision,
                craftsmanship and attention to detail.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-block rounded-full bg-[#1F1F1F] px-8 py-4 text-white transition duration-300 hover:bg-[#B08D57] hover:text-black"
          >
            View All Services
          </Link>
        </div>
      </Container>
    </Section>
  );
}