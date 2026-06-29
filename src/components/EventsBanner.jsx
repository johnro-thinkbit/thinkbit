const events = [
  {
    title: "Onsite",
    description: "Digital Registration Done Right",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Raffle",
    description: "Make your events more exciting",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "Conference",
    description: "Your event's mobile app companion",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
];

export default function EventsBanner() {
  return (
    <section id="events" className="bg-white py-20 px-6">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="text-primary text-[40px] font-bold leading-[1.3] text-center mb-16">
          Powering Every Moment, End-to-End with ThinkBIT Events
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.title} className="text-center flex flex-col items-center gap-4 p-6">
              <div className="text-accent">{event.icon}</div>
              <h3 className="text-primary text-2xl font-semibold">{event.title}</h3>
              <p className="text-body text-base leading-relaxed">{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
