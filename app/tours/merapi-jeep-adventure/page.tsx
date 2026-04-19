import Link from "next/link";

const logistics = [
  { icon: "schedule", label: "Duration", value: "6 Hours" },
  { icon: "alarm", label: "Start Time", value: "4:30 AM / 2 PM" },
  { icon: "location_on", label: "Pickup", value: "Jogja Hotels" },
  { icon: "payments", label: "Price", value: "From $45" },
];

const itinerary = [
  {
    time: "04:30",
    title: "Hotel Pickup",
    description: "Your driver arrives in a comfortable private vehicle.",
    side: "left",
  },
  {
    time: "05:30",
    title: "Basecamp Arrival",
    description: "Briefing and transfer to your classic 4x4 Jeep.",
    side: "right",
  },
  {
    time: "06:30",
    title: "Kaliadem Bunker",
    description: "Golden hour views of the peak from the historic bunker.",
    side: "left",
  },
  {
    time: "07:30",
    title: "Sisa Hartaku Museum",
    description: "A moving archive of the 2010 volcanic eruption.",
    side: "right",
  },
  {
    time: "08:30",
    title: "Alien Stone & River",
    description: "Off-road adventure and the famous \"Face\" stone.",
    side: "left",
  },
  {
    time: "10:00",
    title: "Hotel Drop-off",
    description: "Return to the city with stories of the volcano.",
    side: "right",
  },
];

const included = [
  "Private 4x4 Jeep with Local Driver",
  "Professional English-speaking Guide",
  "All Entrance Fees and Retributions",
  "Cold Mineral Water during the trip",
  "Private Hotel Pickup & Drop-off",
];

const exclusions = [
  "Personal Expenses and Souvenirs",
  "Lunch (Can be arranged on request)",
  "Gratuities for Driver/Guide",
];

const gallery = [
  {
    alt: "Merapi Crater",
    className:
      "col-span-2 row-span-2 overflow-hidden rounded-xl md:col-span-2 md:row-span-2",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPJU9jM_6d80p03ehirVL3O9EfXEA1WrGHSBEscp-ng_i7fwoZASfQ8U0O4DMGP2LTEdjZeVP2tXixY7A6LBNvYKZJlnK02CU17T7vmsbzm6uTbz49ughx6FklxaRgl3rQaT2H0fPgy5GU2sP9GYm-l63eFpmHZCLuA7-6iAlch_Kg3nDCNQU-ZqRHGCSYrtVEWxzNNWIox5xeaDR92Omb6WfkjF1W5ZzoMsKOqoxugSEtZ6g0bN39HqtOr012em1AnAuWXUSuw0xG",
  },
  {
    alt: "Volcanic Path",
    className: "overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzBBfViBMn2C7OpCKwcgfLFfVNRsEoD7mePUkqXQtxlLWTWnb3dPGsFIy20-CBRpmsgoV6C4QdePZnPQ97hQXlIWTcSw0xaqgYp9YNCGIAxJGsgMvkeYmCTyBEkEBAFrbzAXHC9bQmyJqaKQ-pyv1grBUp5bxRs5apv4f5NVPxb9Xdo_xcCWlQZHs5q3SZQKbd-pKtdjsxsc24vsMG1o-HvzkfBxetKf4AlVRnU6SmCebI-_U9mVrRby-V5wsmnBQWgqSfmDoHG4iJ",
  },
  {
    alt: "Sisa Hartaku Museum",
    className: "overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz8DdZG2R2WxXokJ8rTv2CY2QOa6iM3r5FSxfN7hKEpQkBVgjck4YB21MzrGXQ3ScWltLqVLmDoukorIFlo0QFcyxz4xF75OMDlvBirylWP0xHAN6wMNHa5JoL0g2nKis4r7_NTj6er8algu7VwrxVxqOvZjLUAzOS-JpSk8BuEfl3-WsWmOGHuWA1kDjZg_smEJiNN_xBMzrkPNHNNAHttPD9znpXQ6kHlXpNEHrp6IuzNWGvsaspj3Ijg7AeOH57G2BAMjT0XXkP",
  },
  {
    alt: "Jeep River Crossing",
    className: "col-span-2 overflow-hidden rounded-xl md:col-span-2",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs6j9xTyNh1fyFEpkmvQJa0yrRLu7cXvYoDnv7URnqcba3y4Fm-fsAosdGGIBcRXVDqgsef00xGc8OR6AWnDH5_AB4RGGfJOjGPGcjKTrHjWaQ5-_d2FTm41KtQY5QatN0oUGJNhEy2zz_QqPHknrtg7D5a8Ztq585_LEFzhnhX45MaeFOG4xWshxWODwsbaaZ0LKvr9kYld7-_sNrFtRFxJM_6kxPKWypRjj4Z19FqtS0lh88riIzjDzcJFcOpKI6wPbsmvEN7URh",
  },
];

export default function MerapiJeepAdventurePage() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Hero */}
      <section className="relative min-h-screen pt-24 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Merapi Jeep Adventure"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBthb-NSx8WaFLfE9Pjs3_sgSJ7S-3yOsobl38vlzZuQl8zDF90eT2t_lD-PZxSocZqq-DlH2rgFXeWVDDvfwCSGQDwr5N96Tl_v1GHrDQOBigqvH65r5LOsH9OAdN9T4vaiarUd0WEAUB3mubSX5fKV6defk3lIaaDqi02j_giWFgSsMtV2g_YSd-Zh3SP_3CTjGSkokUYW1xqmreJ99mBzFDsB9-0V8r2rHYi5SO1_yQAOz0JRCJkgh0LjQflxLtpgVOQ0PnCBIlG"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="max-w-3xl">
            <span className="inline-block text-primary-fixed font-medium tracking-widest uppercase text-sm mb-4">
              The Tropical Archivist Presents
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-surface mb-6 leading-[1.1] tracking-tighter">
              Merapi Jeep Adventure: A Volcanic Odyssey
            </h1>
            <p className="text-surface-variant text-lg md:text-xl mb-10 max-w-2xl font-light leading-relaxed">
              Conquer the rugged slopes of Mount Merapi in a 4x4 classic jeep
              and witness the raw power of nature.
            </p>
            <a
              href="https://wa.me/#"
              className="inline-flex bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-full font-semibold items-center gap-3 hover:bg-white transition-all transform hover:scale-105"
            >
              <span className="material-symbols-outlined">chat</span>
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Experience Summary & Logistics */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary/30" />
              <span className="font-label text-primary font-bold uppercase tracking-widest text-xs">
                The Lava Tour
              </span>
            </div>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mb-8 leading-tight">
              Tracing the Path of Fire
            </h2>
            <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg">
              <p>
                In 2010, Mount Merapi—one of the world&apos;s most active
                volcanoes—redefined the landscape of Yogyakarta. Our expedition
                takes you through the heart of the recovery zones, where nature
                is reclaiming the scorched earth.
              </p>
              <p>
                Witness the poignant displays at the Mini Museum{" "}
                <span className="italic">&quot;Sisa Hartaku&quot;</span>, a house
                preserved exactly as it was after the heat cloud passed. Marvel
                at the <span className="italic">&quot;Alien Stone&quot;</span>,
                a massive volcanic bomb ejected from the crater, and feel the
                adrenaline of off-road maneuvers through the lava-carved
                riverbeds.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {logistics.map((item) => (
              <div
                key={item.label}
                className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between border border-outline-variant/10"
              >
                <span className="material-symbols-outlined text-primary mb-4">
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-outline mb-1">
                    {item.label}
                  </p>
                  <p className="font-headline text-xl text-primary">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary Timeline */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl text-primary mb-4">
              Adventure Itinerary
            </h2>
            <p className="font-body text-on-surface-variant">
              A curated timeline of your volcanic expedition.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-outline-variant/30 hidden md:block" />
            <div className="space-y-12">
              {itinerary.map((step) => {
                const isLeft = step.side === "left";
                return (
                  <div
                    key={step.time}
                    className="flex flex-col md:flex-row items-center gap-8 relative"
                  >
                    <div
                      className={`md:w-1/2 ${isLeft ? "text-right hidden md:block" : "hidden md:block"}`}
                    >
                      {isLeft ? (
                        <>
                          <h3 className="font-headline text-2xl text-primary">
                            {step.title}
                          </h3>
                          <p className="text-on-surface-variant">
                            {step.description}
                          </p>
                        </>
                      ) : null}
                    </div>

                    <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center z-10 shrink-0 border-4 border-surface-container-low">
                      <span className="text-xs font-bold">{step.time}</span>
                    </div>

                    <div className="md:w-1/2">
                      <div className={isLeft ? "md:hidden" : ""}>
                        <h3 className="font-headline text-xl md:text-2xl text-primary">
                          {step.title}
                        </h3>
                        <p className="text-on-surface-variant">
                          {step.description}
                        </p>
                      </div>
                      {!isLeft ? (
                        <div className="hidden md:block">
                          <h3 className="font-headline text-2xl text-primary">
                            {step.title}
                          </h3>
                          <p className="text-on-surface-variant">
                            {step.description}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inclusions / Exclusions */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-surface-container-lowest p-12 rounded-2xl shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]">
            <div>
              <h3 className="font-headline text-3xl text-primary mb-8 border-b border-outline-variant/20 pb-4">
                What&apos;s Included
              </h3>
              <ul className="space-y-4">
                {included.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary-container"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    <span className="text-on-surface-variant">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-3xl text-primary mb-8 border-b border-outline-variant/20 pb-4">
                Exclusions
              </h3>
              <ul className="space-y-4">
                {exclusions.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error/60">
                      cancel
                    </span>
                    <span className="text-on-surface-variant">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 overflow-hidden bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 mb-12 flex justify-between items-end">
          <div>
            <span className="font-label text-primary font-bold uppercase tracking-widest text-xs">
              Visual Archive
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mt-2">
              Through the Dust
            </h2>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
            {gallery.map((img) => (
              <div key={img.src} className={img.className}>
                <img
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  alt={img.alt}
                  src={img.src}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary text-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container rounded-full blur-3xl opacity-20 -mr-48 -mt-48" />
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold mb-8">
            Ready for the lava tour?
          </h2>
          <p className="text-xl text-primary-fixed mb-12 max-w-2xl mx-auto font-light">
            Join us for an unforgettable expedition to the heart of Java&apos;s
            most powerful landscape. Expert drivers, classic rides, and timeless
            memories await.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="https://wa.me/#"
              className="bg-surface text-primary px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-secondary-fixed transition-colors"
            >
              <span className="material-symbols-outlined">send</span>
              Chat with an Adventure Expert
            </a>
            <Link
              href="/#tours"
              className="border border-surface/30 text-surface px-10 py-5 rounded-full font-bold text-lg hover:bg-surface/10 transition-colors"
            >
              View More Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
