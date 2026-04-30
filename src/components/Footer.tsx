export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l9 6-9 6-9-6 9-6z" />
                <path d="M3 14l9 6 9-6" />
              </svg>
            </div>
            <span className="font-display text-xl text-slate-900">ScholarHub</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-slate-600">
            One application, hundreds of scholarships. Build your profile once, then apply to every
            scholarship that fits — without re-entering a single field.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">Students</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Browse scholarships</li>
            <li>Common App profile</li>
            <li>Application tracker</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">About</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Our mission</li>
            <li>Help center</li>
            <li>Privacy</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ScholarHub. A demo project.
      </div>
    </footer>
  );
}
