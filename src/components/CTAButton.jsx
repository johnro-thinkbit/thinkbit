export default function CTAButton({ children, className = "" }) {
  return (
    <button
      className={`bg-accent hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition-colors ${className}`}
    >
      {children}
    </button>
  );
}
