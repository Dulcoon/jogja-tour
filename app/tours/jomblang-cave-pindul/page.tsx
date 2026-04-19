import Link from "next/link";

const logistics = [
  { icon: "schedule", label: "Duration", value: "8 Hours" },
  { icon: "alarm", label: "Start Time", value: "6:30 AM" },
  { icon: "near_me", label: "Pickup", value: "Yogya Hotels" },
  { icon: "payments", label: "Price", value: "From $75" },
];

const itinerary = [
  {
    time: "06:30",
    title: "Morning Departure",
    description:
      "Your private chauffeur arrives at your hotel in Yogyakarta for a comfortable drive through the scenic countryside of Gunung Kidul.",
    side: "left",
  },
  {
    time: "09:30",
    title: "The Descent",
    description:
      "Rappel 60 meters down into Jomblang Cave. Trek through the tunnel to witness the legendary \"Light of Heaven\".",
    side: "right",
  },
  {
    time: "12:30",
    title: "Midday Refuel",
    description:
      "A traditional Javanese lunch box prepared by local villagers, featuring fresh regional ingredients.",
    side: "left",
  },
  {
    time: "13:30",
    title: "River Tubing",
    description:
      "Relax as you float through Pindul Cave and visit the cascading Oyo River waterfall for a refreshing swim.",
    side: "right",
  },
  {
    time: "15:30",
    title: "Return Journey",
    description:
      "Head back to the city, arriving at your hotel just in time to catch the sunset or enjoy dinner.",
    side: "left",
  },
];

const included = [
  "Professional rappelling equipment & caving gear",
  "River tubing gear (tubes, life jackets, helmets)",
  "Traditional local lunch & mineral water",
  "All entrance fees & park insurance",
  "Private air-conditioned transport",
];

const exclusions = [
  "Personal expenses & souvenirs",
  "Staff gratuities (optional)",
  "Breakfast or evening meals",
];

const gallery = [
  {
    alt: "Jomblang Sinkhole",
    className: "col-span-2 row-span-1 md:row-span-2 overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA9BtMQo8_aXNqPNg1eNxpXbBsm6vbZ3kG9y_QOHPeIAmTSNgr1UpamABjDlnBBR9KkvGzEl6aXigxAwpLKIfNTRAJVWyTOz6vNRFQVDapfQI6M45cQXK-d_YSdUQbfQTmyR9419DJcFZFd6aJMuVYBm0rcBqiP47w_kpXeaO5zXrtqe_6sg5iSCrtzRR7swHpjNJdwL-Fw8q4UvYSyU4oYwUTMpLsxjY2_ZlEhygG5Q4H1gaXsYK26Tsekqgsvuy-B5TOQnPrVHlI",
  },
  {
    alt: "Light of Heaven",
    className: "col-span-1 overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDobKevUvW-RY9Gv_2xbBDo_kblWZf9dQIitoBi8yAh3twbLrTRAh2BVpHqV61qpoYWuHMcxgVP9YulL02vzE25rRL8nQ5AEGg1P0icd7RcFXSfr3GnhyErfysJ5Cp_gnQ7_Y4SE0PWrccfZbuisjNgFcfEO-uhzzd-FO2NxAbaPEEsqA1PYHk3qynsBiLBixpVSzKA-Gy-H98ZvSINQSmuCGAbKPVE0q2Pk-7x1SKd8CDIcV6zzJ7PrzIDY09kqzdiA_RKQ5MjcmOW",
  },
  {
    alt: "Oyo River Canyon",
    className: "col-span-1 overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJu2VmncygzIZjkXU52phpYy0b0pmZp3EI3LnUll9xN2IN8b5vW0fetD0J9avQIT7Rv6W3GMLL4_i36xSVxBXEbXjuclu5Y5lVviM8eqPSnKtNoVEcV80SI9Rlg6Z1eUrUYfTx3wU7LS3TYjN6OD-zy6MGUQQmMF5ubnY9vyqaF0Q-a4VO4wfNmQvhjKlp5RiEbeBUqYUO9_CwZvStcQdPrbhOivENjY03Ln42zQ8udI80yki5A5h2E2vxJivBT2cVrAVR6vJ7swmF",
  },
  {
    alt: "Gunung Kidul Hills",
    className: "col-span-2 md:col-span-1 overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz3xUYl5tqFRFunKr-yMuolcVYNobwc_TR010o2LJQq184HZF_lraeTtR9ubsoLcQ_UMySncOKvs5MTk0eQE7mMQ4uI16Fz_ck0551NALXC5nPp4g0Xngf9dp-9WpWFYRcxP5QRilrU4AwBADFMfJxjrPZSdVuI4qX7Y_kUx71iLa8YDNSlx6xnfwQM57mDc_8LZqb2UsYqru2QlhkJwTdd8DPAQJbHzlQr0YyRufLDfm0CprxqHmLAv0Y1IgFD--HaHXLUns-s4PB",
  },
  {
    alt: "Ropes and Gear",
    className: "col-span-1 overflow-hidden rounded-xl",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK6BERU_rG0hKrK4EvRdkvCu8TAF3GtWxmjSh7LmVE7CAwGeb-EXrgDxcRK1qXM7gs2AlaMid0Tw1zsRP38PCVoCf1azj8p4GlcVaM8DXfCmAXJOqr0T3vlNmEVzD8UGdKkB1rbX8Cg2LCCbeu3FXVrbwlfG9QBxnwLvqruilHf0EnO1J_OEu4UigEK3aKTryNek_9NpxcYjBibo1SMp49sA9Rt9zTtTAflCSbA5ZB_C1DZnz1mNyRhwgoTjTEpSK6eNxbTzYvOB6M",
  },
];

export default function JomblangCavePindulPage() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Hero */}
      <header className="relative min-h-screen pt-24 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.85]"
            alt="Jomblang Cave Light Beam"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQi9F1UE3ds_CyLMQg7K9NE-xPxQRMEm1MS-bGmu-_T04smTgsVsab9us3IA6GDrlmCSEKASBzfYEJlYBUi2NgeWwKG-22LIJlbrEEQWfRLaV6b6zLtK6t0UEC9ILmi4N1MIgx9YbI49sTixvgWs7o-u7xZoViO1OoFtOIws2HIX4Vwk1sGIRcEVGW39H8OVmE7Se1iPYmYtVswe5rOAYb3USz5ebdOVdT3XES9GPyvp4_-yrNpwM-3DsU_pjsgbaqX30fDV8x5JY8"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-screen-xl mx-auto px-8 md:px-24 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-primary-fixed/30 backdrop-blur-md text-on-primary-fixed rounded-full font-label text-[10px] uppercase tracking-[0.2em] mb-6">
              Adventure Archive 042
            </span>
            <h1 className="font-headline text-5xl md:text-7xl italic tracking-tight text-white mb-6 leading-[1.1]">
              Jomblang Cave &amp; Pindul River:{" "}
              <span className="block">The Descent into Light</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
              Experience the majestic rays of heaven and a serene river tubing
              journey through ancient limestone caves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/#"
                className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-full font-label text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  chat
                </span>
                Book via WhatsApp
              </a>
              <a
                href="#itinerary"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-label text-sm uppercase tracking-widest transition-all"
              >
                View Itinerary
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Logistics Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {logistics.map((item) => (
              <div
                key={item.label}
                className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)] flex flex-col items-center text-center"
              >
                <span className="material-symbols-outlined text-primary text-3xl mb-4">
                  {item.icon}
                </span>
                <span className="font-label text-[10px] uppercase tracking-widest text-secondary mb-1">
                  {item.label}
                </span>
                <span className="font-headline text-xl text-on-surface italic">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Experience */}
      <section className="pb-32 overflow-hidden bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <span className="font-label text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
                The Narrative
              </span>
              <h2 className="font-headline text-4xl md:text-5xl italic tracking-tight text-on-surface mb-8 leading-tight">
                A geological journey through time and light.
              </h2>
              <div className="space-y-6 font-body text-on-surface-variant leading-relaxed">
                <p>
                  Jomblang Cave is not merely a destination; it is a profound
                  descent into the Earth&apos;s history. Formed thousands of
                  years ago by geological collapse, this vertical cave houses a
                  subterranean forest—an ecosystem untouched by the world
                  above.
                </p>
                <p>
                  The highlight remains the Grubug Cave section, where at
                  midday, the sun aligns perfectly with the aperture above,
                  casting a &quot;Light of Heaven&quot; that illuminates the
                  ancient limestone pillars. It is a moment of stillness that
                  defies description.
                </p>
                <p>
                  Transitioning from the depths, the Pindul River offers a
                  rhythmic counterpoint. Drift through the cool, dark waters of
                  the karst cave on inner tubes, witnessing the slow-dance of
                  stalactites above before emerging into the vibrant green of
                  the Oyo River waterfall.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="pt-12">
                  <img
                    className="w-full aspect-[3/4] object-cover rounded-xl shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]"
                    alt="Jomblang Cave Rappel"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB5ufMf6yMB4OqniQTsLyzABtE66aEHkVugdzthx5m-N0dUeGbyzgSxfUOTVDjVHrotVv8hWthk8rxUPpo1uTSY9JKZMeyvjZE5J-MlFtCNmPn5SyOJT-NTisHkO2ZhJJHxEFAEfgPiTEY-qnP-L_a58XZ9w5EpU4YylGRX1Vp_MwLcsGiQwbK7FpO4wTA0KvLuaUDl-vB6PNfYVxYMpWLFm83LbmiYsc9g7fLZEdRF_t-DV4UTZHAK4BNmNu1UoKcpCXwV2tzFkxt"
                  />
                </div>
                <div>
                  <img
                    className="w-full aspect-[3/4] object-cover rounded-xl shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]"
                    alt="Pindul River Tubing"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg-mFU1P4E8rRhnr3btr0lWfPo4JUUWvTujvuakn0lBU_5zoX2sLqS6dCd0iRuZYEFFVOahkrssZuiW6e5FITrLPV8QvRjy6T2O7IRIe_BpLCiyeoNdvC_ZpuOFQ6bPpCMjc2LGUAZi_s1maqQFY2kPio9wWM3wd4wqLK2A6pIbvq-psk_qlTK3E3dwbVEikeo86io0-1Ta4ufqO48ZkQZumvanbyDoq79lw1C_wfN5ag0z9ULIz29QECWVRqVXCABgu2xXZQ15BSJ"
                  />
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-surface-container-low rounded-full blur-3xl opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Adventure Itinerary */}
      <section
        id="itinerary"
        className="py-32 bg-surface-container-low scroll-mt-28"
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="text-center mb-20">
            <span className="font-label text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
              The Schedule
            </span>
            <h2 className="font-headline text-4xl md:text-5xl italic tracking-tight text-on-surface mb-4">
              A Day in the Archipelago
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 hidden md:block" />
            <div className="space-y-24">
              {itinerary.map((step) => {
                const right = step.side === "right";
                return (
                  <div
                    key={step.time}
                    className={`relative flex flex-col ${right ? "md:flex-row-reverse" : "md:flex-row"} md:items-center`}
                  >
                    <div
                      className={`md:w-1/2 ${right ? "md:pl-16" : "md:pr-16 md:text-right"} mb-4 md:mb-0`}
                    >
                      <span className="font-headline text-2xl italic text-primary">
                        {step.time}
                      </span>
                      <h3 className="font-body font-bold text-lg text-on-surface mt-1">
                        {step.title}
                      </h3>
                    </div>

                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-sm z-10" />

                    <div
                      className={`md:w-1/2 ${right ? "md:pr-16 md:text-right" : "md:pl-16"} pl-10`}
                    >
                      <p className="text-on-surface-variant">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inclusions & Exclusions */}
      <section className="py-32 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-surface-container-lowest p-12 rounded-xl shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]">
              <h3 className="font-headline text-3xl italic text-on-surface mb-8">
                What is Included
              </h3>
              <ul className="space-y-4 font-body">
                {included.map((text) => (
                  <li key={text} className="flex items-center gap-4 text-on-surface-variant">
                    <span
                      className="material-symbols-outlined text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-container p-12 rounded-xl">
              <h3 className="font-headline text-3xl italic text-on-surface mb-8">
                Exclusions
              </h3>
              <ul className="space-y-4 font-body">
                {exclusions.map((text) => (
                  <li key={text} className="flex items-center gap-4 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary">
                      cancel
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Archive (Gallery) */}
      <section className="py-32 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="text-center mb-16">
            <span className="font-label text-sm uppercase tracking-[0.2em] text-primary mb-4 block">
              Visual Artifacts
            </span>
            <h2 className="font-headline text-4xl md:text-5xl italic tracking-tight text-on-surface">
              The Archive
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[350px]">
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
      <section className="py-32 bg-primary text-on-primary">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 text-center">
          <h2 className="font-headline text-4xl md:text-6xl italic mb-8 max-w-3xl mx-auto leading-tight">
            Ready for the adventure of a lifetime?
          </h2>
          <p className="font-body text-lg text-primary-fixed mb-12 max-w-xl mx-auto">
            Our adventure experts are ready to curate your perfect journey
            through the heart of Yogyakarta.
          </p>
          <a
            href="https://wa.me/#"
            className="bg-primary-fixed text-on-primary-fixed px-12 py-5 rounded-full font-label text-sm uppercase tracking-widest inline-flex items-center justify-center gap-4 mx-auto hover:opacity-90 transition-all shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)] group"
          >
            <span
              className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              chat_bubble
            </span>
            Chat with an Adventure Expert
          </a>

          <div className="mt-10">
            <Link
              href="/#tours"
              className="inline-flex text-on-primary/80 hover:text-on-primary underline underline-offset-4"
            >
              Back to all tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

