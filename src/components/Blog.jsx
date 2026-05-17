import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { fetchBlogPosts } from "../services/api";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="blog" className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="section-label">Insights</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Tips for Smarter City Deliveries
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {loading
            ? [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-96 animate-pulse rounded-2xl bg-gray-200"
                />
              ))
            : posts.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand">
                      {post.date}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="line-clamp-2 font-bold capitalize text-gray-900">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-500">{post.excerpt}</p>
                    <a
                      href="#"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand transition group-hover:gap-2"
                    >
                      Read More <HiArrowRight />
                    </a>
                  </div>
                </motion.article>
              ))}
        </div>
      </div>
    </section>
  );
}
