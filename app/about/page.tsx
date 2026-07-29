import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#1F1F1F] py-28">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
              About O'Donnell Tiling
            </p>

            <h1 className="mb-8 font-serif text-5xl text-white md:text-6xl">
              Built on Experience.
              <br />
              Driven by Quality.
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              With over 10 years of professional experience, O'Donnell Tiling
              delivers premium wall and floor tiling throughout Sligo and the
              surrounding counties. Every project is completed with precision,
              reliability and genuine pride in the finished result.
            </p>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 font-serif text-4xl text-[#1F1F1F]">
                Craftsmanship Comes First
              </h2>

              <p className="mb-6 leading-8 text-gray-600">
                O'Donnell Tiling was built on one simple principle: every job
                deserves the same level of care, whether it's a kitchen
                splashback or a complete luxury bathroom.
              </p>

              <p className="mb-6 leading-8 text-gray-600">
                We specialise in bathrooms, wet rooms, wall tiling, floor
                tiling, large-format porcelain and modern finishes for homes
                across the west of Ireland.
              </p>

              <p className="leading-8 text-gray-600">
                From the first consultation through to the final clean-up,
                quality workmanship, reliability and attention to detail are at
                the heart of everything we do.
              </p>
            </div>

            <div className="flex aspect-square items-center justify-center rounded-3xl bg-gray-200 text-gray-500">
              Professional Photo of Paul
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}