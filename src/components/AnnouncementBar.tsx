export default function AnnouncementBar() {
  return (
    <div
      className="relative overflow-hidden bg-deep-espresso text-center text-[11px] tracking-[0.18em] text-warm-ivory"
      role="status"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(197,160,120,0.45), transparent)",
          backgroundSize: "200% 100%",
        }}
        aria-hidden
      />
      <p className="relative px-4 py-2.5 uppercase">
        The art of giving — candy arrangements &amp; personalized gifts · CAD
      </p>
    </div>
  );
}
