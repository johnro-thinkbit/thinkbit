export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-bold mb-4">ThinkBIT 10 Years</div>
            <p className="text-gray-400">We make Ideas Happen</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">Outsource teams</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Websites</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Web Apps</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Mobile Apps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="#company" className="hover:text-white transition-colors">Our Company</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Certifications</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 text-gray-300 px-3 py-1 rounded text-sm">ISO 27001</span>
              <span className="bg-white/10 text-gray-300 px-3 py-1 rounded text-sm">PSIA</span>
              <span className="bg-white/10 text-gray-300 px-3 py-1 rounded text-sm">DMAP</span>
              <span className="bg-white/10 text-gray-300 px-3 py-1 rounded text-sm">GDAP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-4 text-center text-gray-400 text-sm">
          2026 © ThinkBIT Solutions. Privacy Policy.
        </div>
      </div>
    </footer>
  );
}
