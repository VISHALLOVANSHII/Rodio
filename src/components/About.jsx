import { motion } from "framer-motion";
import { FaCheckCircle, FaLeaf, FaGlobeAmericas } from "react-icons/fa";
import LogisticsImage from "./LogisticsImage";

const features = [
  "Same-day city deliveries",
  "Verified driver partners",
  "24/7 customer support",
  "Live GPS order tracking",
];

const aboutImages = [
  {
    src: "https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=800&h=500",
    alt: "Delivery rider with package",
    className: "col-span-2 h-52 w-full rounded-2xl object-cover sm:h-64",
  },
  {
    src: "https://images.pexels.com/photos/4483612/pexels-photo-4483612.jpeg?auto=compress&cs=tinysrgb&w=500&h=350",
    alt: "Delivery van on city street",
    className: "h-32 w-full rounded-2xl object-cover",
  },
  {
    src: "https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg?auto=compress&cs=tinysrgb&w=500&h=350",
    alt: "Cargo truck for goods transport",
    className: "h-32 w-full rounded-2xl object-cover",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-3">
            {aboutImages.map((img) => (
              <LogisticsImage key={img.alt} {...img} />
            ))}
          </div>
          <div className="absolute -bottom-6 -right-2 z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-accent shadow-lg sm:-right-6">
            <span className="text-2xl font-extrabold text-brand">50K+</span>
            <span className="text-center text-[10px] font-bold leading-tight text-brand">
              Deliveries
              <br />
              Done
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">About Us</p>
          <h2 className="text-3xl font-bold leading-snug text-gray-900 md:text-4xl">
            India&apos;s On-Demand Transport Partner
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-gray-600">
            Ekta Express connects you with bikes, autos, and trucks for instant
            pickups — just like Porter or Rapido. Book in seconds and track live.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm font-medium text-gray-800"
              >
                <FaCheckCircle className="mt-0.5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10">
                <FaLeaf className="text-brand" />
              </span>
              <div>
                <p className="text-sm font-bold text-gray-900">Eco Routes</p>
                <p className="text-xs text-gray-500">Optimized city paths</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10">
                <FaGlobeAmericas className="text-brand" />
              </span>
              <div>
                <p className="text-sm font-bold text-gray-900">50+ Cities</p>
                <p className="text-xs text-gray-500">Expanding every month</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
