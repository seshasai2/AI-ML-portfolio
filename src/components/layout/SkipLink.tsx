export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 bg-[var(--accent)] text-black px-4 py-2 rounded font-medium"
    >
      Skip to main content
    </a>
  );
}
