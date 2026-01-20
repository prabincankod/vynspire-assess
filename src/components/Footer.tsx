export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white mt-auto">
      <div className="reading-container py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="metadata">© 2026 Journal. Written with care.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="minimal-link text-xs">
              About
            </a>
            <a href="#" className="minimal-link text-xs">
              Archive
            </a>
            <a href="#" className="minimal-link text-xs">
              Subscribe
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
