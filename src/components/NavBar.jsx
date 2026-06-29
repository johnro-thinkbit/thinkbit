import CTAButton from "./CTAButton";

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-4">
        <a href="/" className="text-primary text-xl font-bold">ThinkBIT</a>

        <div className="hidden md:flex items-center gap-6 text-primary font-medium">
          <a href="#services" className="hover:text-accent transition-colors">Services</a>
          <a href="#events" className="hover:text-accent transition-colors">Events</a>
          <a href="#odoo" className="hover:text-accent transition-colors">Odoo</a>
          <a href="#company" className="hover:text-accent transition-colors">Our Company</a>
          <a href="#careers" className="hover:text-accent transition-colors">Careers</a>
        </div>

        <div className="flex items-center gap-4">
          <CTAButton>Let's Talk</CTAButton>
          <button className="md:hidden text-primary" aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
