import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaMotorcycle, FaTruck, FaShippingFast } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { fetchServices } from "../services/api";
import LogisticsImage from "./LogisticsImage";

const iconMap = {
  bike: FaMotorcycle,
  ace: FaTruck,
  truck: FaShippingFast,
};

export default function Services() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="section-label">Book a Vehicle</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Choose Your Ride
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500">
            From quick 2-wheeler deliveries to full truck loads — pick what fits your trip.
          </p>
        </div>

        {loading ? (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {items.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden bg-brand/5">
                    <LogisticsImage
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-br-2xl bg-accent">
                      <Icon className="text-lg text-brand" />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                      {service.description}
                    </p>
                    <a
                      href="#home"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand transition group-hover:gap-2"
                    >
                      Book Now <HiArrowRight />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
