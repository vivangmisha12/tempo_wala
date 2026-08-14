export default function AmbientBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base sky-to-road gradient: deep navy up top, burnt haze low */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0A1628 0%, #0F2044 32%, #17264a 52%, #3a2318 78%, #1a0d0a 100%)",
        }}
      />

      {/* Warm radial glow rising from the road, behind the vehicle */}
      <div
        className="absolute left-1/2 bottom-0 h-[70%] w-[85%] -translate-x-1/2 rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,107,53,0.35) 0%, rgba(193,39,45,0.18) 40%, rgba(193,39,45,0) 72%)",
        }}
      />

      {/* Cool atmospheric glow, upper field */}
      <div
        className="absolute -top-1/4 left-1/3 h-[60%] w-[60%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(58,110,199,0.22) 0%, rgba(58,110,199,0) 70%)",
        }}
      />

      {/* Side vignettes to frame the composition without touching the vehicle centrally */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,22,40,0.55) 0%, rgba(10,22,40,0) 22%, rgba(10,22,40,0) 78%, rgba(10,22,40,0.55) 100%)",
        }}
      />

      {/* Bottom vignette anchoring the road */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: "linear-gradient(180deg, rgba(10,7,6,0) 0%, rgba(10,6,5,0.65) 100%)",
        }}
      />

      {/* Top vignette for nav legibility */}
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background: "linear-gradient(180deg, rgba(6,12,24,0.55) 0%, rgba(6,12,24,0) 100%)",
        }}
      />

      {/* Fine grain for filmic texture */}
      <div className="grain-overlay" />
    </div>
  );
}
