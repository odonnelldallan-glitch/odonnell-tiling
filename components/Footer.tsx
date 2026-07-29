export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 md:grid-cols-3">
          <div>
            <h3 className="mb-2 font-serif text-3xl text-white">
              O'Donnell Tiling
            </h3>

            <div className="mb-6 h-1 w-14 rounded bg-[#B08D57]" />

            <p className="leading-8 text-gray-400">
              Premium wall and floor tiling throughout Sligo and the surrounding
              counties. Bathrooms, wet rooms, kitchens and large-format tiles
              installed with precision, care and attention to detail.
            </p>
          </div>

          <div>
            <h3 className="mb-2 font-serif text-2xl text-white">
              Services
            </h3>

            <div className="mb-6 h-1 w-14 rounded bg-[#B08D57]" />

            <ul className="space-y-3">
              <li className="transition hover:text-white">Bathrooms</li>
              <li className="transition hover:text-white">Wet Rooms</li>
              <li className="transition hover:text-white">Wall Tiling</li>
              <li className="transition hover:text-white">Floor Tiling</li>
              <li className="transition hover:text-white">
                Kitchen Splashbacks
              </li>
              <li className="transition hover:text-white">
                Large Format Tiles
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-serif text-2xl text-white">
              Contact
            </h3>

            <div className="mb-6 h-1 w-14 rounded bg-[#B08D57]" />

            <ul className="space-y-4">
              <li>Sligo, Ireland</li>

              <li>
                <a
                  href="tel:+353860894022"
                  className="transition hover:text-[#B08D57]"
                >
                  086 089 4022
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@odonnelltiling.ie"
                  className="transition hover:text-[#B08D57]"
                >
                  info@odonnelltiling.ie
                </a>
              </li>

              <li>Free Quotations</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 md:flex-row">
            <p>© {year} O'Donnell Tiling. All Rights Reserved.</p>

            <p>
              Designed & Developed by{" "}
              <span className="text-[#B08D57]">West Operations</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}