export default function WhatsAppFab() {
  return (
    <a
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-primary text-surface p-4 rounded-full shadow-[0_40px_40px_-5px_rgba(27,28,25,0.2)] hover:scale-105 transition-transform group"
      href="https://wa.me/#"
      aria-label="Chat with an Adventure Expert via WhatsApp"
    >
      <span
        className="material-symbols-outlined text-2xl"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        chat
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 pr-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:pr-2 transition-[max-width,opacity,padding] duration-500 font-label text-sm font-semibold">
        Chat with an Adventure Expert
      </span>
    </a>
  );
}

