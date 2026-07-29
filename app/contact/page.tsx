import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <section
          className="py-28"
          style={{ backgroundColor: "#1F1F1F" }}
        >
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p
              className="mb-3 text-sm uppercase tracking-[0.3em]"
              style={{ color: "#B08D57" }}
            >
              Contact
            </p>

            <h1 className="mb-8 font-serif text-5xl md:text-6xl text-white">
              Let's Talk About Your Project
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
              Whether you're renovating a bathroom, installing a new floor or
              planning a complete tiling project, we'd love to hear from you.
              Get in touch today for a free, no-obligation quotation.
            </p>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
            <div>
              <h2
                className="mb-8 font-serif text-4xl"
                style={{ color: "#1F1F1F" }}
              >
                Get In Touch
              </h2>

              <div className="space-y-8">
                <div>
                  <p
                    className="mb-2 text-sm uppercase tracking-widest"
                    style={{ color: "#B08D57" }}
                  >
                    Phone
                  </p>

                  <a
                    href="tel:+353860894022"
                    className="text-2xl"
                    style={{ color: "#1F1F1F" }}
                  >
                    086 089 4022
                  </a>
                </div>

                <div>
                  <p
                    className="mb-2 text-sm uppercase tracking-widest"
                    style={{ color: "#B08D57" }}
                  >
                    Email
                  </p>

                  <a
                    href="mailto:info@odonnelltiling.ie"
                    className="text-xl break-all"
                    style={{ color: "#1F1F1F" }}
                  >
                    info@odonnelltiling.ie
                  </a>
                </div>

                <div>
                  <p
                    className="mb-2 text-sm uppercase tracking-widest"
                    style={{ color: "#B08D57" }}
                  >
                    Location
                  </p>

                  <p className="text-xl" style={{ color: "#1F1F1F" }}>
                    Sligo, Ireland
                  </p>
                </div>

                <div>
                  <p
                    className="mb-2 text-sm uppercase tracking-widest"
                    style={{ color: "#B08D57" }}
                  >
                    Availability
                  </p>

                  <p className="text-xl" style={{ color: "#1F1F1F" }}>
                    Free Quotations Available
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-10 shadow-sm">
              <h2
                className="mb-6 font-serif text-3xl"
                style={{ color: "#1F1F1F" }}
              >
                Request a Quote
              </h2>

              <p className="mb-8 leading-8 text-gray-600">
                Contact us by phone or email and we'll arrange a convenient time
                to discuss your project and provide a free quotation.
              </p>

              <a
                href="tel:+353860894022"
                className="mb-4 block rounded-full px-8 py-4 text-center text-white"
                style={{ backgroundColor: "#1F1F1F" }}
              >
                Call Now
              </a>

              <a
                href="mailto:info@odonnelltiling.ie"
                className="block rounded-full px-8 py-4 text-center"
                style={{
                  color: "#1F1F1F",
                  backgroundColor: "#ffffff",
                  border: "2px solid #1F1F1F",
                }}
              >
                Send an Email
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}