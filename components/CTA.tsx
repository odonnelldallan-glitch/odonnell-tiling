export default function CTA() {
  return (
    <section className="bg-[#1F1F1F] py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
          Free Quotes
        </p>

        <h2 className="mb-6 font-serif text-4xl text-white md:text-5xl">
          Ready to Start Your Project?
        </h2>

        <p className="mb-10 text-lg leading-8 text-gray-300">
          Whether you're renovating a bathroom, upgrading your kitchen or
          planning a complete tiling project, O'Donnell Tiling is here to help.
          Get in touch today for a free, no-obligation quote.
        </p>

        <a
          href="/contact"
          className="inline-block rounded-full bg-[#B08D57] px-8 py-4 font-medium text-white transition hover:opacity-90"
        >
          Request a Free Quote
        </a>
      </div>
    </section>
  );
}