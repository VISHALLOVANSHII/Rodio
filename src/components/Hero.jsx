import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import BookingBar from "./BookingBar";
import LogisticsImage from "./LogisticsImage";
import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-visible bg-gradient-to-br from-brand via-brand to-brand-dark pb-24 pt-28 md:pb-28 md:pt-32"
    >
      <motion.div
        className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-20 h-64 w-64 rounded-full bg-white/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-32 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-40">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">City Logistics · On Demand</p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.12]">
            Your Best Trusted <span className="text-accent">Transports</span>{" "}
            Services
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80">
            Experience safe and on-time delivery with our comprehensive
            logistics and transportation solutions at Ekta Express — book bikes,
            autos, or trucks in minutes.
          </p>
          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-brand transition hover:bg-accent-hover"
          >
            Explore More <HiArrowRight />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl  ">
            <LogisticsImage
              src={hero}
              alt="Delivery partner with goods"
              className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[400px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/50 to-transparent" />
          </div>
          <div className="absolute -bottom-3 -left-3 rounded-2xl bg-accent px-5 py-3 shadow-lg sm:-left-5">
            <p className="text-xs font-semibold text-brand/70">Live in</p>
            <p className="text-lg font-extrabold text-brand">10+ Cities</p>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 translate-y-1/2">
        <BookingBar />
      </div>
    </section>
  );
}
