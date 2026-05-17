import { useEffect, useState } from "react";
import { fetchStats } from "../services/api";

export default function StatsBanner() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchStats().then(setItems);
  }, []);

  return (
    <section className="border-y border-gray-200 bg-white py-10">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {items.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold text-brand">{stat.value}</p>
            <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
