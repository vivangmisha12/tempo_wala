export default function StorySection() {
  return (
    <section className="relative bg-midnight px-6 py-28 sm:px-10 sm:py-36 lg:px-20">
      {/* Faint road-line divider, echoing the highway motif */}
      <div className="mx-auto mb-16 h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-bone/15 to-transparent" />

      <div className="mx-auto max-w-5xl">
        <h2
          className="font-devanagari font-bold text-bone text-balance"
          style={{ fontSize: "clamp(1.9rem, 5vw, 3.6rem)", lineHeight: 1.2 }}
        >
          हर रास्ते की अपनी कहानी होती है।
        </h2>

        <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-bone/60 sm:text-lg">
          हर शहर की गलियों में, हर सुबह की भीड़ में, एक टेम्पो अपनी रफ़्तार से गुज़रता है — कभी
          स्कूल जाते बच्चों को लेकर, कभी बाज़ार की सब्ज़ियों को, कभी बस किसी की देर हो चुकी दोपहर को।
          यह कोई शानदार सफ़र नहीं, पर यही असली भारत का सफ़र है — हॉर्न, धूल, धूप और भरोसे से बना हुआ।
        </p>

        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-bone/10 pt-10 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium text-highway sm:text-3xl">28+</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-bone/45">राज्य</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-highway sm:text-3xl">500+</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-bone/45">रोज़ के सफ़र</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-highway sm:text-3xl">24/7</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-bone/45">सड़क पर</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-highway sm:text-3xl">∞</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-bone/45">कहानियाँ</p>
          </div>
        </div>
      </div>
    </section>
  );
}
