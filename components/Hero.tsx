import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

      <Image
        src="/images/hero-bathroom.jpg"
        alt="Luxury bathroom completed by O'Donnell Tiling"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">

        <p className="mb-6 uppercase tracking-[0.45em] text-[#B08D57]">
          PRECISION • DETAIL • CRAFTSMANSHIP
        </p>

        <h1 className="mb-8 text-6xl font-semibold leading-none md:text-8xl">
          Premium Wall &
          <br />
          Floor Tiling
        </h1>

        <p className="mx-auto max-w-2xl text-xl leading-9 text-zinc-200">
          Specialists in bathrooms, wet rooms, kitchens, large format tiles
          and premium flooring throughout Sligo and the surrounding counties.
        </p>

        <div className="mt-14 flex flex-col justify-center gap-5 sm:flex-row">

          <button className="rounded-full bg-[#B08D57] px-10 py-4 font-semibold text-black transition duration-300 hover:scale-105">
            Get a Free Quote
          </button>

          <button className="rounded-full border border-white px-10 py-4 transition duration-300 hover:bg-white hover:text-black">
            View Our Work
          </button>

        </div>

      </div>

      <div className="absolute bottom-8 left-1/2 h-14 w-px -translate-x-1/2 bg-[#B08D57]" />

    </section>
  );
}