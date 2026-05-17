import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchTeam } from "../services/api";

export default function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeam().then(setMembers).finally(() => setLoading(false));
  }, []);

  return (
    <section id="team" className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="section-label">Our Experts</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Meet Our Operations & Support Team
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? [1, 2, 3, 4].map((n) => (
                <div key={n} className="h-80 animate-pulse rounded-2xl bg-gray-200" />
              ))
            : members.map((member, i) => (
                <motion.article
                  key={member.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-gray-900">{member.name}</h3>
                    <p className="mt-1 text-sm text-brand">{member.role}</p>
                  </div>
                </motion.article>
              ))}
        </div>
      </div>
    </section>
  );
}
