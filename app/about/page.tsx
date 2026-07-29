import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#1F1F1F] py-28 md:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#B08D57]">
              About O'Donnell Tiling
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-tight text-white md:text-6xl">
              Built on Experience.
              <br />
              Driven by Quality.
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              O'Donnell Tiling provides professional wall and floor tiling
              throughout Sligo and the surrounding counties. With more than a
              decade of experience, every project is completed with precision,
              reliability and genuine pride in the finished result.
            </p>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
                Our Approach
              </p>

              <h2 className="mb-8 font-serif text-4xl text-[#1F1F1F] md:text-5xl">
                Quality workmanship on every job.
              </h2>

              <div className="space-y-6 text-lg leading-8 text-gray-600">
                <p>
                  O'Donnell Tiling was built on one simple principle: every job
                  deserves the same level of care, whether it's a kitchen
                  splashback or a complete bathroom renovation.
                </p>

                <p>
                  We specialise in bathrooms, wet rooms, wall tiling, floor
                  tiling, large-format porcelain and modern finishes, delivering
                  work that's built to last and finished to a high standard.
                </p>

                <p>
                  From the first conversation through to the final clean-up, you
                  can expect honest advice, reliable communication and attention
                  to every detail. The goal is simple: a finish you'll be proud
                  of for years to come.
                </p>
              </div>
            </div>

            <div className="flex aspect-square flex-col items-center justify-center rounded-3xl border border-gray-200 bg-gray-100 p-10 text-center">
              <div className="mb-6 h-16 w-16 rounded-full bg-[#B08D57]/15" />

              <h3 className="mb-3 font-serif text-2xl text-[#1F1F1F]">
                Professional Photo
              </h3>

              <p className="max-w-sm leading-7 text-gray-500">
                A professional photograph of Paul will be added here before
                launch to help customers put a face to the business.
              </p>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}