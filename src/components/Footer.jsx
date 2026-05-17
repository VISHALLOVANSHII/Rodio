import {
  FaTruck,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaBoxOpen,
} from "react-icons/fa";

const features = [
  { icon: FaShippingFast, label: "Fast Delivery" },
  { icon: FaShieldAlt, label: "Secure Payment" },
  { icon: FaHeadset, label: "24/7 Support" },
  { icon: FaBoxOpen, label: "Safe Delivery" },
];

const industryLinks = ["2 Wheeler", "3 Wheeler", "Mini Truck", "Pickup Truck"];
const companyLinks = ["About Us", "Our Team", "Careers", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                <Icon className="text-xl text-accent" />
              </span>
              <p className="text-sm font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <FaTruck className="text-brand" />
              </span>
              <span className="text-xl font-bold">
                Ekta <span className="text-accent">Express</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Your trusted partner for on-demand city transport like Porter & Rapido solutions.
              Delivering excellence across every mile since 2001.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-accent">Vehicle Types</h4>
            <ul className="mt-4 space-y-2">
              {industryLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-sm text-white/60 transition hover:text-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-accent">Company Info</h4>
            <ul className="mt-4 space-y-2">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#about"
                    className="text-sm text-white/60 transition hover:text-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-accent">Newsletter</h4>
            <p className="mt-4 text-sm text-white/60">
              Subscribe for logistics tips and company updates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-full"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none"
              />
              <button
                type="submit"
                className="bg-accent px-5 text-sm font-bold text-brand transition hover:bg-accent-hover"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Ekta Express. All rights reserved.
          </p>
          <div className="flex gap-3">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm transition hover:bg-accent hover:text-brand"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
