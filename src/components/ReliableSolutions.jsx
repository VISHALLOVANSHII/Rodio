import { motion } from "framer-motion";

const SOLUTION_IMG = "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=700&h=500&fit=crop";

export default function ReliableSolutions() {
  return (
    <section id="track" className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl shadow-xl">
          <img src={SOLUTION_IMG} alt="Delivery van on city road" className="h-72 w-full object-cover lg:h-96" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="section-label">Why Choose Us</p>
          <h2 className="text-3xl font-bold leading-snug text-gray-900 md:text-4xl">Reliable Transport for Every City Trip</h2>
          <p className="mt-5 text-sm leading-relaxed text-gray-600">
            Transparent pricing, instant driver matching, and live tracking — built for businesses and individuals who need goods moved fast.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { value: "50K+", label: "Trips Completed" },
              { value: "4.8★", label: "App Rating" },
              { value: "15min", label: "Avg. Pickup" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-brand">{item.value}</p>
                <p className="mt-1 text-xs text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
