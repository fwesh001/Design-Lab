import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-4">About</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Design Lab provides professional design tools made simple. Erase backgrounds, swap scenes, and generate custom-sized designs instantly—all in one clean, simple workspace.
            </p>
            <div className="mt-6 flex space-x-4">
              <Link 
                href="#" 
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="Twitter"
              >
                Twitter
              </Link>
              <Link 
                href="#" 
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="GitHub"
              >
                GitHub
              </Link>
              <Link 
                href="#" 
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="LinkedIn"
              >
                LinkedIn
              </Link>
            </div>
          </div>

          {/* Column 2: Legal */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/terms" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  href="/privacy" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/cookies" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/help" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/support" 
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Support Desk
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-200 pt-8">
          <p className="text-center text-sm text-neutral-500">
            © {currentYear} Design Lab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
