import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-start overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            alt="Borobudur Sunrise"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDET1h6cpWiU2_6Da5t-BYutiZZcb_tZbJMtkQ7zXBX2zFiRjzsLcs-ND7j9Q1nWX1Gl2vP7PlHsGa69L0Yzgsva0gao_ds1keohg3K2aA5jgmiY3tniKYvYVlmFqNGgfR5CXCWS_2UsF3dC34jFGJtmf4dw3NxessK6l1DxEeWJAtyv-si_kLtB99Sl2dVlOQTyafxvD2VIj1g5-G-QgQn0YVVhdbNsPOmycmynip-Kwf7FXt0O43QCho_3KjOZg8Z9Fy1DWdPNv_8"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-on-background/80 via-on-background/40 to-transparent" />
        </div>

        <div className="relative z-10 px-8 md:px-24 max-w-4xl text-surface">
          <span className="inline-block px-4 py-1.5 bg-primary-fixed/20 backdrop-blur-sm text-primary-fixed rounded-full text-xs font-bold tracking-[0.2em] mb-6 uppercase">
            The Tropical Archivist
          </span>
          <h1 className="text-5xl md:text-8xl leading-[1.1] mb-6 -tracking-wider">
            Explore the Beauty of Yogyakarta with Ease
          </h1>
          <p className="text-lg md:text-xl font-light text-surface-container-high/90 mb-10 max-w-xl font-body">
            Private Tours, Local Guides, Best Experience Guaranteed. We don&apos;t
            just sell tours; we archive your memories.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              className="inline-flex items-center gap-3 bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-on-background/30 group"
              href="https://wa.me/#"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                chat
              </span>
              Book Now via WhatsApp
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="about"
        className="py-24 px-8 md:px-24 bg-surface scroll-mt-28"
      >
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <span className="material-symbols-outlined text-4xl text-primary">
                explore
              </span>
              <h3 className="text-xl font-bold">Experienced Local Guides</h3>
              <p className="text-on-surface-variant text-sm font-light">
                Born and raised in Jogja, our guides share stories that travel
                books missed.
              </p>
            </div>
            <div className="space-y-4">
              <span className="material-symbols-outlined text-4xl text-primary">
                tune
              </span>
              <h3 className="text-xl font-bold">Private &amp; Customizable</h3>
              <p className="text-on-surface-variant text-sm font-light">
                Your pace, your interests. We tailor every itinerary to your
                unique travel style.
              </p>
            </div>
            <div className="space-y-4">
              <span className="material-symbols-outlined text-4xl text-primary">
                commute
              </span>
              <h3 className="text-xl font-bold">Luxury Hotel Pickup</h3>
              <p className="text-on-surface-variant text-sm font-light">
                Seamless door-to-door service in premium, air-conditioned private
                vehicles.
              </p>
            </div>
            <div className="space-y-4">
              <span className="material-symbols-outlined text-4xl text-primary">
                bolt
              </span>
              <h3 className="text-xl font-bold">Fast Response</h3>
              <p className="text-on-surface-variant text-sm font-light">
                Direct communication via WhatsApp for bookings and instant travel
                advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section
        id="tours"
        className="py-32 px-1 md:px-24 bg-surface-container-low scroll-mt-28"
      >
        <div className=" mx-auto">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <span className="text-primary font-label font-bold tracking-widest uppercase text-xs">
                Curated Experiences
              </span>
              <h2 className="text-4xl md:text-6xl mt-2 tracking-tight">
                Our Signature Journeys
              </h2>
            </div>
            <p className="max-w-md text-on-surface-variant font-light md:text-right">
              Carefully selected destinations that capture the soul and rhythm
              of Javanese heritage.
            </p>
          </div>

          <div
            id="destinations"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 scroll-mt-28"
          >
            {/* Card 1 */}
            <div className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  alt="Borobudur"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSsKjd7L6rBc5I4MtOczHsm1t6NrjU0_lqjdH8TaIb6HbXpqTl2EVMa8X6vuK-4DG8PF1ad0GRvB7VIubUKQzD0NFWOMt7W0W4VMDncGV9A7JK52XjS9JHhLeatQBTGiW6ymDpfUdBao8gA1JDD5aTsfskCaOEVGJA1Vp57_VZDDIhtu0Dj6TYoFb3w4RvGX8Tt2It5JSO6nHZb3JY4UlmRnnF2jQSM7ishlMaFjjvfWk_UN3qIBjYPrdhJfQEW15XaY2a4nOZnbOn"
                />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                  $55 / Person
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2">
                  Full Day • 10 Hours
                </span>
                <h3 className="text-2xl mb-4">Borobudur Sunrise Tour</h3>
                <p className="text-on-surface-variant text-sm font-light mb-8 line-clamp-3">
                  Witness the celestial beauty of the world&apos;s largest Buddhist
                  temple as the sun breaks over the horizon.
                </p>
                <Link
                  href="/tours/borobudur-sunrise"
                  className="mt-auto inline-flex items-center text-primary font-bold gap-2 text-sm uppercase tracking-tighter"
                >
                  View Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  alt="Merapi Jeep"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl1PEcFQCb_HzoaJuffnQREwGRU0MTj4jKBQZAGrfuuNO7qN589ffSo8jrGZlJasvsTW68gXmcAh-RPWQZ7N2bxfHmRPNmQAKW3qe8Rb0MTJsYHN4IeaugqRMhRLa-wtMow4uV-45y56Ms3MEBu_BMa8YIhWnoZ24nUp0fR3NlahzliYGNSvt_OqVVh68UzL_bth7pyOpkWXxojcDJMC7JnRJInsb7JotbkPsxG0S7am8XrcjlWaV8am5TAR82MgmsvRtiNxUsWX0Q"
                />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                  $45 / Person
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2">
                  Morning • 6 Hours
                </span>
                <h3 className="text-2xl mb-4">Merapi Jeep Adventure</h3>
                <p className="text-on-surface-variant text-sm font-light mb-8 line-clamp-3">
                  A thrill-seeking journey through the lava paths of Indonesia&apos;s
                  most active volcano in an open-top Jeep.
                </p>
                <Link
                  href="/tours/merapi-jeep-adventure"
                  className="mt-auto inline-flex items-center text-primary font-bold gap-2 text-sm uppercase tracking-tighter"
                >
                  View Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  alt="Jomblang Cave"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPQwv-ttKcnFT0bynfKRlfGs-lQegR_kw5LaxAIU74w9pUeaH3cvwFpSpgJq7xIBlAGiThAHV1gDnkgKDwJzQEZEI-ycWjm1jz2FutTFDCIyBC2Gom44HZXAlukv1QBVDO8KUcV6RhbYtgoyuvFtU5ZbQ7MSlM8ebZhhdF7q-9A_y6tz-PCWKmxq2LqsYulpMp-sxHz4c2ji0HUKJ_YI04t6DdR8Sd5aVvTBxwbHmmg1c7nHDGNZm0RA_zX-DQRtjoBcdQXGF8Z-BA"
                />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                  $75 / Person
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2">
                  Full Day • 9 Hours
                </span>
                <h3 className="text-2xl mb-4">Jomblang Cave &amp; Pindul</h3>
                <p className="text-on-surface-variant text-sm font-light mb-8 line-clamp-3">
                  Descend 60 meters into Jomblang cave to see &apos;The Light of
                  Heaven&apos; followed by relaxing river tubing.
                </p>
                <Link
                  href="/tours/jomblang-cave-pindul"
                  className="mt-auto inline-flex items-center text-primary font-bold gap-2 text-sm uppercase tracking-tighter"
                >
                  View Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  alt="Waterfall"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs2XZ2udwFv2Z-8WxLChyk1kdOWyd3vPULMXX0nA5wRQSL-GTNEfAFBmqslvgcPy_I-No_gMWoOodMmRjFdz5t4sMsdy3Whc7dARE8O2sqhwFGZHeqL3Sxt1y3BcnoAj4AZlGnTCsBVoTCsDb1xs6WF30pR6qAvFd3wsvpuNjFMEMkbNxdDU0uFWxcQVuhrWp0Tphs2bC-WgahI7vSa0vgEbwB2uckJ5RFbyHsGfmPDNqnRyc0rOo8uyv-rnwD9Q3TZiglBFY9Sz3z"
                />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                  $40 / Person
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2">
                  Full Day • 8 Hours
                </span>
                <h3 className="text-2xl mb-4">Waterfall &amp; Nature Escape</h3>
                <p className="text-on-surface-variant text-sm font-light mb-8 line-clamp-3">
                  Explore hidden cascades and lush paddy fields in the tranquil
                  hills of Kulon Progo.
                </p>
                <button className="mt-auto flex items-center text-primary font-bold gap-2 text-sm uppercase tracking-tighter">
                  View Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Bento Grid */}
      <section
        id="gallery"
        className="py-32 px-8 md:px-24 bg-surface scroll-mt-28"
      >
        <div className=" mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl mb-4 italic">
              The Archivist&apos;s Collection
            </h2>
            <p className="text-on-surface-variant font-light">
              Moments captured by our travelers across the archipelago.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
            <div className="md:col-span-2 md:row-span-2 rounded-xl overflow-hidden relative group">
              <img
                alt="Prambanan"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2SQEmeEDTXTgaF-ZFD3PFWq9IErrbQZWfnVpXNGF1ajZCTtS0_ln42xMOGOY8G7N9lOryC8sl_AMR-ZyaETxzgCFyygcTiwZTAlDSyqG1pjoNB7Wb2EDpvZ5LpzMG9Lp4_ecghe41xHRGhZ6e-RrrczIoiISayM8oEKoLfuhCt97zoRpH-bbaAo2jFVbxelCdOH8jEoRv9SFMNkxhi6QZGcy2VGkqTsIlWcgiE-WuzWKy3K4XpSONUMDK99JYi3qdbRt09BYvFxWz"
              />
            </div>

            <div className="md:col-span-1 md:row-span-1 rounded-xl overflow-hidden relative group">
              <img
                alt="Local Food"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_e6Uqu3_us2ITQl2iWYHsDkRNBjF4E1Yc3VVh-Ie8f7EJFMBaXrg7NS_P9nEV7_WagZgv_G_xmIV9O1mUurDgYvsWLVKEv6YmGkugisNhVTEaB75kk2WTSgm2HhSBUcUmxIVCsZoSUObE2PKtwpmE5e5dsnZsgiXLxVa3iXeNkBfADCQpcONbftmY8dMoXk2Pp0y9QphH2qOvWpR7jAAYHWmF98WHMRmuKlDMa8vPjONIkmec0OrWcFXXgl9XyAGQt4NgCauBGzKv"
              />
            </div>

            <div className="md:col-span-1 md:row-span-2 rounded-xl overflow-hidden relative group">
              <img
                alt="Batik Art"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv25t_dON1SMrZ4WPrSScvYtiMuPW1_hzKeRpEbq7VULlBu-qiXj6wAaQq4o2kcTPjgGwZXC655aCVznJgwUMpgqdkyB3VLp6brgsRJhJZu1wnrCob9XqEAougNMsj9QQkly8QJJBUBpLSxDdBtTfQwcTVleVi9OdNaOtwLcwRnABlMlIxi9UdZ9hbo8B8maD-PZ_exMPeT0K4OGZMoiSHjqIr1-7Wl7Fkl7NHg_Hd7kU0wiyt0pm0wj0ZQFo2u4Ohe7XaGzPwI-pC"
              />
            </div>

            <div className="md:col-span-1 md:row-span-1 rounded-xl overflow-hidden relative group">
              <img
                alt="Malioboro"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHT1K3Guwu1E_w9ullRdDKsyDx4D0qF2PnnwShOpXq-Aa_gal1zfSk288pZ-mFYUrxyc5DsrtFYUrlNS8P9bcvr_hO8fIfRtXxTeFBakiOUIWn142I9aCsc7WYpvshsJPttQcpICOoPqEY-75xluooGR4s8ZDKJvlr0phOy0DiJR65MSkPqfFUQExSB52HdeaisYbShSzXJV1kgKCx9N_hqsfC7thLK68LszwF7lQJcttfnw2P5Td-bytdTGLAw1HjcGBVVUngR-__"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-8 md:px-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-xl mx-auto relative">
          <span className="absolute top-0 left-0 text-[12rem] font-headline text-primary-fixed/30 leading-none -translate-x-12 -translate-y-24 pointer-events-none select-none">
            “
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="space-y-6">
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={`sarah-star-${i}`}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-xl font-headline italic leading-relaxed">
                &quot;Our guide was like an old friend. He knew exactly when to arrive
                at Borobudur to avoid the crowds. A truly premium experience.&quot;
              </p>
              <div>
                <h4 className="font-bold">Sarah Jenkins</h4>
                <p className="text-sm text-on-surface-variant">London, UK</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={`marc-star-${i}`}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-xl font-headline italic leading-relaxed">
                &quot;The Jeep tour at Merapi was the highlight of our trip. Fast
                response on WhatsApp made the booking seamless and
                stress-free.&quot;
              </p>
              <div>
                <h4 className="font-bold">Marc-Antoine</h4>
                <p className="text-sm text-on-surface-variant">Paris, France</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={`hiroki-star-${i}`}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-xl font-headline italic leading-relaxed">
                &quot;Incredible value for a private tour. From hotel pickup to the
                local lunch, everything was perfectly organized and authentic.&quot;
              </p>
              <div>
                <h4 className="font-bold">Hiroki Sato</h4>
                <p className="text-sm text-on-surface-variant">Tokyo, Japan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-32 px-8 md:px-24 bg-surface">
        <div className="max-w-4xl mx-auto text-center bg-primary-container p-16 rounded-3xl text-on-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              alt="Pattern"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxftNz2UV0r-lPaQY1cZPjZh9b6hTTnd_RaiFxUtPvICPrz2I4yhcOr9ACHpZW0MEj86NoEFsU8v0-5AfM--5T9vz2aWkR30XFv80tNPecjiXRIW0hPmstGg2s9eeMyhQBRLW3ymg_0_PLelN5rN0kcaUH__5jLDYvnTdy7zJRPJX-urX1e9lmwirC3pfiDsSRlmvY4nV_-qSniOaJzD00P4KKgmV06mg0d1MGbkEaSgTAIBgzfY-60z-KKOxgT0pT3eNmJfBW_E2d"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl mb-6">
              Ready for your adventure?
            </h2>
            <p className="text-xl font-light mb-10 text-surface-container-high/80">
              Message us now for a personalized itinerary and current
              availability. We usually respond in less than 5 minutes.
            </p>
            <a
              className="inline-flex items-center gap-4 bg-surface text-primary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl"
              href="https://wa.me/#"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                chat
              </span>
              Chat with an Adventure Expert
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
