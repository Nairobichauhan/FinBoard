
import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="mt-12 py-6 px-8 border-t border-slate-200 text-slate-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-center md:text-left">
          © 2026 FinDash AI Dashboard. All data is encrypted and secure.
        </div>
        <div className="flex gap-6 text-sm">
          <Link href="/help" className="hover:text-blue-600 transition">Support</Link>
          <Link href="/privacy" className="hover:text-blue-600 transition">Privacy Policy</Link>
          <Link href="/api-docs" className="hover:text-blue-600 transition">API Docs</Link>
        </div>
      </div>
    </footer>
  );
}