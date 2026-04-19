import Link from "next/link";

const keyInfo = [
  { icon: "schedule", label: "Duration", value: "10 Hours" },
  { icon: "alarm", label: "Start Time", value: "3:30 AM" },
  { icon: "location_on", label: "Pickup", value: "Yogya Hotels" },
  { icon: "payments", label: "Price", value: "From $55" },
];

const itinerary = [
  {
    time: "03:30",
    title: "Hotel Pickup",
    description:
      "Our private driver meets you in your hotel lobby to begin the early morning transit.",
    dotClass: "bg-primary text-on-primary",
    side: "left",
  },
  {
    time: "04:30",
    title: "Arrival at Borobudur Area",
    description: "Reach the base of the temple complex as the night starts to lift.",
    dotClass: "bg-primary-fixed text-primary",
    side: "right",
  },
  {
    time: "05:00",
    title: "Sunrise Viewing",
    description:
      "Experience the first light from Dagi Hill or Punthuk Setumbu for the best panoramic views.",
    dotClass: "bg-secondary text-on-secondary",
    side: "left",
  },
  {
    time: "06:00",
    title: "Temple Exploration",
    description:
      "A guided tour through the temple&apos;s various levels, learning about its history and symbolism.",
    dotClass: "bg-primary text-on-primary",
    side: "right",
  },
  {
    time: "08:30",
    title: "Traditional Breakfast",
    description: "Savor an authentic Javanese breakfast amidst the lush scenery.",
    dotClass: "bg-secondary-container text-on-secondary-container",
    side: "left",
  },
];

const included = [
  {
    title: "Private AC Transport",
    description: "Modern, clean vehicles with expert drivers.",
  },
  {
    title: "Entrance Tickets",
    description: "All access fees to Borobudur and viewing hills included.",
  },
  {
    title: "Professional Local Guide",
    description: "Government licensed guides with deep historical knowledge.",
  },
  {
    title: "Breakfast & Mineral Water",
    description: "Traditional Javanese set breakfast and refreshments.",
  },
];

const excluded = [
  {
    title: "Personal Expenses",
    description: "Souvenirs, additional snacks, or personal shopping.",
  },
  {
    title: "Lunch",
    description: "Optional lunch at local restaurants during return transit.",
  },
  {
    title: "Tipping",
    description: "Gratuities for guide and driver are not mandatory but appreciated.",
  },
];

const gallery = [
  {
    alt: "Sunrise Vista",
    className: "col-span-12 md:col-span-8 rounded-2xl overflow-hidden shadow-lg group",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzppYFFLeImqg6nojLaHUoCdCbrenHbTpontECe8sWSVBABiMAHtI2vywXRusaiRceUGbrdKilht1Z0LWSNRupb4zG8eGGxyZTtmfkYKZJ0J6YjXy7dEywUZwjyKDX9lVLN7DrAwFUfK5HvaJaqTnA__L6N37kHcCtGz2e2kUaxnUblFVp8NiquCkq_P4MDlUnYe8odA4h1NYJeYP3ujtBHlPeHHJ8VchFWW_8Fk4KE_pteHLsYudjzsCQo2nk3HuhTB5frabLASlL",
  },
  {
    alt: "Breakfast Scene",
    className: "col-span-6 md:col-span-4 rounded-2xl overflow-hidden shadow-lg group",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtwmAj13ulFp9goGQEZyo1IgE-NhTh3EwVY-R-0xOkvqjUc219O5r_hBMqpyvOI3M4AX4WT9HJkEmtQ4N9na6QgJr6YtFAkTC96zJv9TuI628i8gNMGkNjVm30YrLygIxC1_oWWDgzg0oYWvwxWjSqWXJjVRPmf2gcjiDXUgFvlX1qCn__T2uf2Yehh4lk0AOBjX97My8wkgWDewq8fRqUBvQq6BlSqcCx6BIkgIYtrHIUd0tkLf9ghUiOoE_r0fhsHO5OReKz_eDf",
  },
  {
    alt: "Stone Detail",
    className: "col-span-6 md:col-span-4 rounded-2xl overflow-hidden shadow-lg group",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOe60k72XMsdXLIdlsJSAYK5tcX9kX-w3uXZfIsgBjOltlhOd3AwVUqvvmEBFzHA0TgQq1GIu0nG6gD8WApHxdVMBic_0KpVxxQyy780fenvdeDKWEP8jVuIOkxod16O-01zylFj9kC9tZYlSGZuNDh03NNtWo0G4yr-YTDMv9GhegJBzc75Q6gFOLWulnzcY6nu4qtQOmtETQHZr6M1p2JVG8rwgA5ZtOJbFu1flmxUJH-LDXAPL6ki2_h7E6hM13JYLO5IU1e8qK",
  },
  {
    alt: "Monks at Temple",
    className: "col-span-12 md:col-span-8 rounded-2xl overflow-hidden shadow-lg group",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5tTbffb4Ps7rlz9_1iL1BISGPzKNhoJEswQ-65xiF8uz2vgfOA8DSClFe4uXYQ8RPWEsY1G1bNblwpMQOBHvr11mdytxYK91jvguVa-l2dtcAZ2GoniGY_4dF_UQVrbubR5O3TiQANXAPEwQUElr0b0Y7AgeuvK_j_xikWJdm3TJWjbIw_99LtUtLJ1n_OqRTx6Exy_0W-V8aK527zEzM9CCFJga0Jfu2lMWV-7GO8li9DzHUTgFzKm739bjpjrKreeTx1DcG5eut",
  },
];

export default function BorobudurSunrisePage() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Hero */}
      <section className="relative min-h-screen pt-24 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Borobudur Sunrise"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFCSCw6-FBtSr9oUUB0glim3opQeFNRS1nEnYg2t2U9wNitdzHHOZQPh-Xy0zrsTmiYWsKkOLFlxPflppgo44N-LUhQLOGn2inyLrJyGY3gbEeWNUSXsa__IKQxH3WZVkV0T1C40ZLEBiXB4Dch0p5U_YrApejU0TW4RPubDrxnksNyg8JUUsfYZhE_U8DN91noO0iAF1GHIQuhyEvq2oaEJ4k-YBBGX6HYxof2iyNu6aYzFinesp3bi624EjNg3urLVxddeZjajlC"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-screen-xl mx-auto px-8 md:px-24 pb-24 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary-fixed/30 backdrop-blur-md text-primary-fixed border border-primary-fixed/20 text-sm font-label uppercase tracking-[0.2em]">
              Spiritual Expedition
            </span>
            <h1 className="text-6xl md:text-8xl text-white font-bold leading-[1.1] mb-8 -tracking-tight">
              Borobudur Sunrise: A Journey to the Heavens
            </h1>
            <p className="text-xl text-stone-200 font-body mb-10 leading-relaxed max-w-2xl">
              Experience the world&apos;s largest Buddhist temple as the first rays
              of light touch the ancient stones, revealing a landscape lost in
              time and mist.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/#"
                className="bg-primary text-on-primary px-8 py-4 rounded-full font-label font-bold flex items-center gap-3 shadow-xl hover:shadow-primary/20 transition-all active:scale-95 bg-gradient-to-r from-primary to-primary-container"
              >
                <span className="material-symbols-outlined">chat</span>
                Book via WhatsApp
              </a>
              <a
                href="#itinerary"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-label font-bold hover:bg-white/20 transition-all"
              >
                View Itinerary
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <p className="text-primary font-label font-bold uppercase tracking-widest mb-4">
              The Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface mb-8 leading-tight">
              Archiving the Soul of Ancient Java
            </h2>
            <div className="space-y-6 text-on-surface-variant font-body text-lg leading-relaxed">
              <p>
                Rising from the emerald plains of Magelang, Borobudur stands as
                a monument to human ingenuity and spiritual devotion. This
                9th-century marvel, adorned with over 2,600 relief panels and
                500 Buddha statues, is more than a destination—it is a cosmic
                narrative carved in volcanic stone.
              </p>
              <p>
                Our curated journey begins in the silent hours before dawn,
                allowing you to witness the temple&apos;s transition from shadow
                to light. It is a moment of profound stillness, where the
                humidity of the jungle meets the warmth of the rising sun,
                creating an atmosphere of ethereal beauty that has captivated
                travelers for centuries.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden shadow-2xl translate-y-8">
              <img
                alt="Temple Detail"
                className="w-full h-[400px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY6xRXIH5DB7Wj5oSsYOhK0uKcXD-fa6tThMAeCV5j3XxmVcWgsIdKGum6zjVO4pJf6-45ed4DloVN4TdOTM1l3t4_g6GYtlTRPCpA59s8P87Qjq5QRBftfizMC8UvkS-eXVmkHgcK8_vKORnlGgaopwJagOOG9I3bUGF2mbTTGPIUbJDcBgvMIlNhr2D-907NTbCEb512-IfWZat7OS1Bbh2C_EnmHZjiPoVlu0k4Nn4u-fCPuVl0pxie9FuQBGSjEopuEbL4o1Nm"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img
                alt="Buddha Statue"
                className="w-full h-[400px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYzh7qFIpIcFLYsZvA-ARZXzjSNP-ynBsKJ1eX0YjXXASlcpMKHsuq_0N6vZP0YkHkBAozZAJOSK0TQ5EIKDLG3LhDTOy1W7mtkn5GS59rPD7JkTokVXk0SsrK46oQqKojqvyMjWY595035TNSz9ux7jq_8tPxO8xDzXGQsVk54GBxvnfbTG7mAZ6zkNLo2msZrGllvoTl-wVAcugJg3Lg0bFkg7MQk2kVDBirhXAncSg3e94QijFcYaNYIrbi-ShEgP0MZ3agC_EO"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Info */}
      <section className="py-12 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {keyInfo.map((item) => (
              <div
                key={item.label}
                className="bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center text-center group hover:bg-primary transition-colors duration-500"
              >
                <span className="material-symbols-outlined text-primary mb-4 text-3xl group-hover:text-on-primary">
                  {item.icon}
                </span>
                <p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant mb-1 group-hover:text-on-primary/70">
                  {item.label}
                </p>
                <p className="text-xl font-headline font-bold text-on-surface group-hover:text-on-primary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section id="itinerary" className="py-24 bg-surface scroll-mt-28">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="mb-16 text-center">
            <p className="text-primary font-label font-bold uppercase tracking-widest mb-4">
              The Timeline
            </p>
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface">
              Planned to Perfection
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 transform -translate-x-1/2" />
            <div className="space-y-12">
              {itinerary.map((step) => {
                const left = step.side === "left";
                return (
                  <div
                    key={step.time}
                    className="relative flex flex-col md:flex-row items-center"
                  >
                    <div
                      className={`flex-1 ${left ? "md:text-right md:pr-12" : ""} ${left ? "mb-4 md:mb-0" : ""}`}
                    >
                      {left ? (
                        <>
                          <h3 className="text-xl font-headline text-on-surface">
                            {step.title}
                          </h3>
                          <p className="text-on-surface-variant font-body">
                            {step.description}
                          </p>
                        </>
                      ) : (
                        <div className="hidden md:block" />
                      )}
                    </div>

                    <div
                      className={`z-10 w-12 h-12 rounded-full flex items-center justify-center font-label text-sm border-4 border-surface shadow-lg ${step.dotClass}`}
                    >
                      {step.time}
                    </div>

                    <div className={`flex-1 ${left ? "md:pl-12" : "md:pl-12 mt-4 md:mt-0"}`}>
                      {left ? (
                        <div className="md:hidden">
                          <h3 className="text-xl font-headline text-on-surface">
                            {step.title}
                          </h3>
                          <p className="text-on-surface-variant font-body">
                            {step.description}
                          </p>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-xl font-headline text-on-surface">
                            {step.title}
                          </h3>
                          <p className="text-on-surface-variant font-body">
                            {step.description}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Included / Excluded */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-surface-container-lowest p-12 rounded-3xl shadow-sm border border-outline-variant/10">
              <h2 className="text-3xl font-headline text-primary mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl">
                  check_circle
                </span>
                What&apos;s Included
              </h2>
              <ul className="space-y-6">
                {included.map((item) => (
                  <li key={item.title} className="flex gap-4 items-start">
                    <div className="bg-primary-fixed p-1 rounded-full">
                      <span className="material-symbols-outlined text-primary text-sm">
                        done
                      </span>
                    </div>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-container-lowest p-12 rounded-3xl shadow-sm border border-outline-variant/10">
              <h2 className="text-3xl font-headline text-secondary mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl">
                  cancel
                </span>
                Excluded
              </h2>
              <ul className="space-y-6">
                {excluded.map((item) => (
                  <li key={item.title} className="flex gap-4 items-start">
                    <div className="bg-secondary-container p-1 rounded-full">
                      <span className="material-symbols-outlined text-secondary text-sm">
                        close
                      </span>
                    </div>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24">
          <div className="mb-12">
            <p className="text-primary font-label font-bold uppercase tracking-widest mb-4">
              The Archive
            </p>
            <h2 className="text-4xl font-headline">Captured Moments</h2>
          </div>
          <div className="grid grid-cols-12 gap-6 h-[600px]">
            {gallery.map((img) => (
              <div key={img.src} className={img.className}>
                <img
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={img.src}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-screen-xl mx-auto px-8 md:px-24 text-center">
          <h2 className="text-4xl md:text-6xl font-headline mb-8">
            Ready to witness the sunrise?
          </h2>
          <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto font-body">
            Chat with us to book your private journey. Our experts are ready to
            curate your perfect Javanese adventure.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a
              className="bg-surface text-primary px-10 py-5 rounded-full font-label font-bold text-lg flex items-center gap-3 hover:bg-surface-bright transition-colors shadow-2xl"
              href="https://wa.me/#"
            >
              <span className="material-symbols-outlined text-3xl">chat</span>
              Chat with an Adventure Expert
            </a>
            <p className="text-sm font-label uppercase tracking-widest opacity-60">
              Usually responds in under 5 minutes
            </p>
          </div>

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

