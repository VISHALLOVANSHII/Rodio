const DELAY = 350;
const delay = (ms = DELAY) => new Promise((resolve) => setTimeout(resolve, ms));

export const vehicleCategories = [
  { id: "2w", label: "2 Wheeler (Bike)" },
  { id: "3w", label: "3 Wheeler (Auto)" },
  { id: "ace", label: "Mini Truck (Tata Ace)" },
  { id: "pickup", label: "Pickup Truck (8ft)" },
  { id: "truck", label: "Truck (14ft+)" },
];

export const loadTypes = [
  { id: "parcel", label: "Parcel / Documents" },
  { id: "household", label: "Household Items" },
  { id: "commercial", label: "Commercial Goods" },
  { id: "fragile", label: "Fragile Items" },
  { id: "bulk", label: "Bulk / Heavy Load" },
];

export const services = [
  {
    id: 1,
    title: "2 Wheeler Delivery",
    description:
      "Fast intra-city parcel delivery on bikes — ideal for documents, food, and small packages.",
    icon: "bike",
    image:
      "https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=800&h=500",
  },
  {
    id: 2,
    title: "Mini Truck (Tata Ace)",
    description:
      "Perfect for shifting furniture, appliances, and medium loads across the city.",
    icon: "ace",
    image:
      "https://images.pexels.com/photos/4483612/pexels-photo-4483612.jpeg?auto=compress&cs=tinysrgb&w=800&h=500",
  },
  {
    id: 3,
    title: "Pickup & Truck",
    description:
      "Heavy-duty pickup and trucks for business cargo, construction material, and bulk moves.",
    icon: "truck",
    image:
      "https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg?auto=compress&cs=tinysrgb&w=800&h=500",
  },
];

export const teamMembers = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "City Operations Lead",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Fleet Manager",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Driver Partner Lead",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
  },
  {
    id: 4,
    name: "Neha Singh",
    role: "Customer Success",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
  },
];

export const stats = [
  { value: "50K+", label: "Deliveries Completed" },
  { value: "4.8★", label: "Customer Rating" },
  { value: "500+", label: "Driver Partners" },
];

export async function fetchServices() {
  await delay();
  return services;
}

export async function fetchTeam() {
  await delay();
  return teamMembers;
}

export async function fetchStats() {
  await delay(200);
  return stats;
}

export async function searchBooking({ from, to, vehicle, loadType }) {
  await delay(600);
  const vehicleLabel =
    vehicleCategories.find((v) => v.id === vehicle)?.label ?? vehicle;
  const loadLabel = loadTypes.find((l) => l.id === loadType)?.label ?? loadType;
  const baseFares = { "2w": 49, "3w": 89, ace: 249, pickup: 449, truck: 899 };
  const base = baseFares[vehicle] ?? 199;
  const distanceFactor = Math.min(from.length + to.length, 20) * 3;
  const loadFactor = { parcel: 0, household: 50, commercial: 80, fragile: 40, bulk: 120 }[
    loadType
  ] ?? 0;

  return {
    from,
    to,
    vehicleLabel,
    loadLabel,
    estimatedFare: `₹${base + distanceFactor + loadFactor}`,
    eta: vehicle === "2w" ? "25–35 mins" : vehicle === "3w" ? "35–50 mins" : "1–2 hrs",
  };
}

export async function fetchBlogPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=3"
  );
  if (!res.ok) throw new Error("Failed to fetch blog posts");

  const posts = await res.json();
  const images = [
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  ];
  const dates = ["May 12, 2026", "May 8, 2026", "May 3, 2026"];

  return posts.map((post, i) => ({
    id: post.id,
    title: post.title.charAt(0).toUpperCase() + post.title.slice(1),
    excerpt: post.body.slice(0, 100) + "...",
    image: images[i],
    date: dates[i],
  }));
}

export async function submitConsultation(formData) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Booking / Contact Request",
      body: JSON.stringify(formData),
      userId: 1,
    }),
  });

  if (!res.ok) throw new Error("Failed to submit form");
  await delay(500);
  return { success: true, id: (await res.json()).id };
}
