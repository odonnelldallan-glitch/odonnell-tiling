import Container from "./Container";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function WhyChoose() {
  const features = [
    {
      title: "10+ Years Experience",
      description:
        "A decade of professional tiling across bathrooms, kitchens, floors and wet rooms.",
    },
    {
      title: "Premium Workmanship",
      description:
        "Attention to detail and high-quality finishes on every project.",
    },
    {
      title: "Bathrooms & Wet Rooms",
      description:
        "Specialists in modern bathrooms, wet rooms and luxury tiled spaces.",
    },
    {
      title: "Large Format Tiles",
      description:
        "Experienced in installing large-format porcelain and feature tiles.",
    },
    {
      title: "Reliable Service",
      description:
        "Clear communication, honest advice and dependable workmanship.",
    },
    {
      title: "Sligo & Surrounding Areas",
      description:
        "Proudly serving homeowners throughout Sligo and neighbouring counties.",
    },
  ];

  return (
    <Section className="bg-[#1F1F1F]">
      <Container>
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built on Quality. Trusted for Craftsmanship."
          description="Every project is completed with care, precision and attention to detail. Whether it's a full bathroom renovation or a simple splashback, the same high standards apply."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-[#B08D57]/40 hover:bg-white/10"
            >
              <div className="mb-5 h-1 w-12 rounded bg-[#B08D57]" />

              <h3 className="mb-4 font-serif text-2xl text-white">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}