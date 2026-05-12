export default function CoupleBackgroundOverlays() {
  return (
    <>
      <div className="absolute inset-0 bg-ink-900/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-900/10 to-ink-900/70" />
      <div className="absolute inset-0 bg-vignette" />
      <div className="grain-overlay" />
    </>
  );
}
