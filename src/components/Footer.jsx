import Link from "next/link";
import { Leaf } from "lucide-react";
import Newsletter from "@/components/Newsletter";

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M14 9h3V6h-3c-1.66 0-3 1.34-3 3v2H9v3h2v6h3v-6h3l1-3h-4v-2c0-.55.45-1 1-1z" />
    </svg>
  );
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M18.9 3H21.6l-5.8 6.62L22.6 21h-5.34l-4.18-5.47L8.3 21H5.6l6.2-7.08L5.4 3h5.48l3.78 5L18.9 3zm-.94 16.2h1.48L8.1 4.72H6.5l11.46 14.48z" />
    </svg>
  );
}

const shopLinks = [
  { href: "/shop", label: "All Plants" },
  { href: "/shop?category=Tropical", label: "Tropical" },
  { href: "/shop?category=Succulent", label: "Succulents" },
  { href: "/shop?petFriendly=true", label: "Pet-Friendly" },
];

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/blog", label: "Plant Care Guides" },
  { href: "/contact", label: "Contact Us" },
  { href: "/cart", label: "Cart" },
];

export default function Footer() {
  return (
    <footer className="border-t border-sage-100 bg-sage-900 text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-600 text-cream">
                <Leaf size={18} strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-medium">Leaf &amp; Bloom</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-cream/70">
              Hand-picked houseplants and honest plant care, delivered with
              care from our greenhouse to your home.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: InstagramIcon, label: "Instagram" },
                { Icon: FacebookIcon, label: "Facebook" },
                { Icon: XIcon, label: "X (Twitter)" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-sage-600"
                >
                  <Icon width={16} height={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-medium">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-medium">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-medium">Stay in the loop</h3>
            <p className="mt-4 text-sm text-cream/70">
              Seasonal care tips and new arrivals, once or twice a month.
            </p>
            <div className="mt-4">
              <Newsletter variant="dark" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Leaf &amp; Bloom. All rights reserved.</p>
          <p>Made with care for plant people everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
