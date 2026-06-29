import CTAButton from "./CTAButton";

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-6 pt-20 pb-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-primary text-[56px] font-extrabold leading-[1.2] mb-6">
              Let's launch your software!
            </h1>
            <p className="text-body text-base leading-relaxed mb-8">
              Trusted by Enterprises, Government Agencies, NGOs, SMEs, and Startups
            </p>
            <CTAButton className="text-lg px-8 py-4">INQUIRE NOW</CTAButton>
          </div>
          <div className="bg-gray-100 rounded-xl h-[400px] flex items-center justify-center text-gray-400">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        </div>
      </div>

      <div className="w-full bg-bg-alt py-6 mt-20">
        <div className="max-w-[1280px] mx-auto px-6 text-center text-body text-base font-medium tracking-wider">
          Hotel 101 | PhilHealth | Ogilvy | UNDP | Globe
        </div>
      </div>
    </section>
  );
}
