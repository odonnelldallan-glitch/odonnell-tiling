import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#1F1F1F] py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#B08D57]">
          Free Quotes
        </p>

        <h2 className="mx-auto mb-8 max-w-3xl font-serif text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
          Ready to Transform Your Home?
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-8 text-gray-300">
          Whether you're renovating a bathroom, upgrading your kitchen or
          planning a complete tiling project, O'Donnell Tiling delivers
          high-quality workmanship with honest advice, clear communication and
          attention to every detail.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-[#B08D57] px-10 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c79d5c] hover:shadow-xl"
        >
          Request a Free Quote
        </Link>
      </div>
    </section>
  );
}