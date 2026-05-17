import { FaShieldAlt, FaClock, FaBox, FaHeadset } from "react-icons/fa";

const items = [
  { icon: FaShieldAlt, title: "Safe & Secure", desc: "We ensure safety & security" },
  { icon: FaClock, title: "On Time Delivery", desc: "We ensure on-time delivery" },
  { icon: FaBox, title: "Real Time Tracking", desc: "Track your order in real time" },
  { icon: FaHeadset, title: "24/7 Support", desc: "We provide 24/7 support" },
];

export default function ValueProps() {
  return (
    <section className="bg-white pb-16 pt-36 md:pb-20 md:pt-40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10">
              <Icon className="text-2xl text-brand" />
            </span>
            <h3 className="font-bold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
