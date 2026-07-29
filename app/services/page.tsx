import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Bathrooms",
    description:
      "Complete bathroom tiling finished to a high standard, from preparation through to the final grout line.",
  },
  {
    title: "Wet Rooms",
    description:
      "Professional wet room installations combining modern design with long-lasting durability and practicality.",
  },
  {
    title: "Wall Tiling",
    description:
      "Precise wall tiling for bathrooms, kitchens, utility rooms and feature walls in any style.",
  },
  {
    title: "Floor Tiling",
    description:
      "Expert installation of porcelain and ceramic floor tiles, creating durable, level and beautifully finished floors.",
  },
  {
    title: "Kitchen Splashbacks",
    description:
      "Stylish splashbacks that protect your walls while giving your kitchen a clean, contemporary finish.",
  },
  {
    title: "Large Format Tiles",
    description:
      "Experienced installation of large-format porcelain tiles with careful planning and precision for a flawless finish.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#1F1F1F] py-28 md:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#B08D57]">
              Our Services
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-tight text-white md:text-6xl">
              Professional Tiling Services
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              From bathrooms and wet rooms to kitchens, floors and large-format
              porcelain, every project is completed with quality workmanship,
              attention to detail and pride in the finished result.
            </p>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-[#B08D57] hover:shadow-lg"
                >
                  <div className="mb-5 h-1 w-12 rounded bg-[#B08D57]" />

                  <h2 className="mb-4 font-serif text-2xl text-[#1F1F1F]">
                    {service.title}
                  </h2>

                  <p className="leading-7 text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#B08D57]">
              Why Choose O'Donnell Tiling?
            </p>

            <h2 className="mb-8 font-serif text-4xl text-[#1F1F1F]">
              Quality workmanship from start to finish.
            </h2>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600">
              Every project is approached with the same commitment to quality,
              whether it's a small kitchen splashback or a complete bathroom
              renovation. You'll receive honest advice, reliable communication
              and a finish designed to stand the test of time.
            </p>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}