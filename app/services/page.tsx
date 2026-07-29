import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Bathrooms",
    description:
      "Complete bathroom tiling with precision, durability and a premium finish.",
  },
  {
    title: "Wet Rooms",
    description:
      "Professional wet room installations designed for both style and practicality.",
  },
  {
    title: "Wall Tiling",
    description:
      "Clean, accurate wall tiling for kitchens, bathrooms and living spaces.",
  },
  {
    title: "Floor Tiling",
    description:
      "High-quality porcelain, ceramic and natural stone floor installations.",
  },
  {
    title: "Kitchen Splashbacks",
    description:
      "Modern splashbacks that complete and protect your kitchen.",
  },
  {
    title: "Large Format Tiles",
    description:
      "Experienced installation of large-format tiles for contemporary homes.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#1F1F1F] py-28">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
              Our Services
            </p>

            <h1 className="mb-8 font-serif text-5xl text-white md:text-6xl">
              Professional Tiling Services
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              High-quality workmanship across every project, from bathrooms and
              wet rooms to kitchens, floors and large-format installations.
            </p>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition hover:-translate-y-1 hover:border-[#B08D57] hover:shadow-lg"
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
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}