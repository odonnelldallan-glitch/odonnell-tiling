export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-serif text-2xl text-white">
              O'Donnell Tiling
            </h3>

            <p className="leading-7">
              Premium wall and floor tiling throughout Sligo and the surrounding
              counties. Bathrooms, wet rooms, kitchens and large format tiles
              installed with precision and care.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl text-white">
              Services
            </h3>

            <ul className="space-y-2">
              <li>Bathrooms</li>
              <li>Wet Rooms</li>
              <li>Wall Tiling</li>
              <li>Floor Tiling</li>
              <li>Kitchen Splashbacks</li>
              <li>Large Format Tiles</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-xl text-white">
              Contact
            </h3>

            <ul className="space-y-3">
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

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm">
          <p>© {year} O'Donnell Tiling. All Rights Reserved.</p>

          <p className="mt-2 text-gray-500">
            Designed & Developed by West Operations
          </p>
        </div>
      </div>
    </footer>
  );
}