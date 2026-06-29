export default function ServiceCard({ title, description, icon }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col gap-4">
      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
        {icon}
      </div>
      <h3 className="text-primary text-2xl font-semibold">{title}</h3>
      <p className="text-body text-base leading-relaxed flex-1">{description}</p>
      <a href="#learn-more" className="text-accent font-semibold text-sm hover:underline mt-auto">
        LEARN MORE
      </a>
    </div>
  );
}
