import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-16 px-8 md:px-24 mt-24 bg-stone-100 dark:bg-stone-950">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-screen-xl mx-auto text-left">
        <div className="col-span-1 md:col-span-1">
          <Link
            href="/"
            className="font-headline text-lg text-stone-900 dark:text-stone-100 font-bold mb-6 block"
          >
            Jogja Adventure Tour
          </Link>
          <p className="text-stone-600 dark:text-stone-400 font-body text-sm tracking-wide">
            Bringing you closer to the heart and heritage of Central Java through curated private journeys.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-6 text-sm uppercase tracking-widest">
            Discovery
          </h4>
          <ul className="space-y-3 font-body text-sm tracking-wide">
            <li>
              <Link
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="/#tours"
              >
                Tours
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="/#destinations"
              >
                Destinations
              </Link>
            </li>
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                Travel Guides
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-6 text-sm uppercase tracking-widest">
            Company
          </h4>
          <ul className="space-y-3 font-body text-sm tracking-wide">
            <li>
              <Link
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="/#about"
              >
                About Us
              </Link>
            </li>
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                Sustainability
              </a>
            </li>
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-6 text-sm uppercase tracking-widest">
            Connect
          </h4>
          <ul className="space-y-3 font-body text-sm tracking-wide">
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                Contact Support
              </a>
            </li>
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors underline"
                href="#"
              >
                TripAdvisor
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto mt-16 pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-stone-600 dark:text-stone-400 font-body text-sm tracking-wide">
          © {new Date().getFullYear()} Jogja Adventure Tour. Archiving the soul of Yogyakarta.
        </p>
      </div>
    </footer>
  );
}
