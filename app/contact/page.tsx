import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#1F1F1F] py-28 md:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#B08D57]">
              Contact
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-tight text-white md:text-6xl">
              Let's Talk About Your Project
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              Whether you're renovating a bathroom, installing a new floor or
              planning a complete tiling project, get in touch for a free,
              no-obligation quotation. We'd be happy to discuss your ideas and
              answer any questions you have.
            </p>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#B08D57]">
                Contact Details
              </p>

              <h2 className="mb-10 font-serif text-4xl text-[#1F1F1F]">
                Get In Touch
              </h2>

              <div className="space-y-10">
                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
                    Phone
                  </p>

                  <a
                    href="tel:+353860894022"
                    className="text-2xl text-[#1F1F1F] transition hover:text-[#B08D57]"
                  >
                    086 089 4022
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
                    Email
                  </p>

                  <a
                    href="mailto:info@odonnelltiling.ie"
                    className="break-all text-xl text-[#1F1F1F] transition hover:text-[#B08D57]"
                  >
                    info@odonnelltiling.ie
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
                    Location
                  </p>

                  <p className="text-xl text-[#1F1F1F]">
                    Sligo & Surrounding Counties
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
                    Free Quotations
                  </p>

                  <p className="leading-8 text-gray-600">
                    Every project starts with a free, no-obligation quotation
                    and honest advice based on your requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-10 shadow-sm">
              <h2 className="mb-6 font-serif text-3xl text-[#1F1F1F]">
                What Happens Next?
              </h2>

              <p className="mb-8 leading-8 text-gray-600">
                Give us a call or send an email with a few details about your
                project. We'll discuss your requirements, answer any questions
                you have and arrange a convenient time to provide a free
                quotation if required.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:+353860894022"
                  className="block rounded-full bg-[#1F1F1F] px-8 py-4 text-center font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57]"
                >
                  Call Now
                </a>

                <a
                  href="mailto:info@odonnelltiling.ie"
                  className="block rounded-full border-2 border-[#1F1F1F] bg-white px-8 py-4 text-center font-semibold text-[#1F1F1F] transition-all duration-300 hover:border-[#B08D57] hover:text-[#B08D57]"
                >
                  Send an Email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}