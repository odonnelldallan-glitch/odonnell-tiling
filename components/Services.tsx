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
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
            Our Services
          </p>

          <h2 className="mb-6 font-serif text-4xl text-[#1F1F1F] md:text-5xl">
            Professional Tiling Services
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-gray-600">
            From modern bathrooms to large-format porcelain flooring, every job
            is completed with precision, care and attention to detail.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-[#B08D57] hover:shadow-lg"
            >
              <div className="mb-5 h-1 w-12 rounded bg-[#B08D57]" />

              <h3 className="font-serif text-2xl text-[#1F1F1F]">
                {service}
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="/services"
            className="inline-block rounded-full bg-[#1F1F1F] px-8 py-4 text-white transition hover:bg-[#B08D57]"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
}