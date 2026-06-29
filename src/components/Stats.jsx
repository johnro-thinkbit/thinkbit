const stats = [
  { value: "600+", label: "Projects" },
  { value: "10+", label: "Years in the business" },
  { value: "300+", label: "Satisfied clients" },
  { value: "10+", label: "Countries worked with" },
];

export default function Stats() {
  return (
    <section className="bg-primary py-20 px-6">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="text-white text-[40px] font-bold leading-[1.3] text-center mb-16">
          ThinkBIT by the Numbers
        </h2>
        <div className="flex flex-wrap justify-center gap-12 md:gap-16 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-accent text-5xl font-extrabold mb-2">{stat.value}</div>
              <div className="text-gray-300 text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
