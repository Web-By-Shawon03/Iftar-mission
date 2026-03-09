import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  CheckCircle2,
  Compass,
  Facebook,
  Flame,
  GanttChart,
  Globe2,
  HeartHandshake,
  Instagram,
  LayoutDashboard,
  MapPin,
  Menu,
  Moon,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Sun,
  Twitter,
  Users,
  Utensils,
  Wand2,
} from "lucide-react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const districts = ["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi"];

const mosques = [
  {
    id: 1,
    name: "Baitul Noor Jame Masjid",
    location: "Gulshan Avenue, Dhaka",
    district: "Dhaka",
    menu: "Dates, biryani, fresh juice",
    capacity: 450,
    contact: "+880 1711-230220",
  },
  {
    id: 2,
    name: "Al Falah Community Mosque",
    location: "Agrabad, Chattogram",
    district: "Chattogram",
    menu: "Khichuri, chicken roast",
    capacity: 320,
    contact: "+880 1812-800909",
  },
  {
    id: 3,
    name: "Masjid Al Huda",
    location: "Zindabazar, Sylhet",
    district: "Sylhet",
    menu: "Haleem, fruits, yogurt",
    capacity: 280,
    contact: "+880 1610-553322",
  },
  {
    id: 4,
    name: "Noorani Central Mosque",
    location: "Boyra, Khulna",
    district: "Khulna",
    menu: "Dates, samosa, rice",
    capacity: 210,
    contact: "+880 1912-440118",
  },
  {
    id: 5,
    name: "Rahmaniya Jame Masjid",
    location: "Sopura, Rajshahi",
    district: "Rajshahi",
    menu: "Lentil soup, fruit platter",
    capacity: 360,
    contact: "+880 1918-238880",
  },
];

const features = [
  {
    title: "Discover Nearby Mosques",
    description: "Find verified mosques offering Iftar within minutes using smart location filters.",
    icon: Compass,
  },
  {
    title: "Share Iftar Information",
    description: "Mosque leaders can update menus, capacity, and directions in real-time.",
    icon: Utensils,
  },
  {
    title: "Support Community",
    description: "Connect with local volunteers and donors to make Ramadan more meaningful.",
    icon: HeartHandshake,
  },
  {
    title: "Help People During Ramadan",
    description: "Reduce food waste and ensure more people can break their fast together.",
    icon: Users,
  },
];

const stats = [
  { label: "Mosques onboarded", value: "520+" },
  { label: "Iftar served nightly", value: "18k" },
  { label: "Community volunteers", value: "2,400" },
  { label: "Districts covered", value: "37" },
];

const adminTasks = [
  {
    title: "Approve submissions",
    description: "Review new mosque entries with automated spam detection.",
    icon: ShieldCheck,
  },
  {
    title: "Moderate listings",
    description: "Edit menus, capacity, and contact details instantly.",
    icon: GanttChart,
  },
  {
    title: "Analytics dashboard",
    description: "Track Iftar attendance, volunteer signups, and impact metrics.",
    icon: LayoutDashboard,
  },
];

const menuTypes = ["Dates", "Biryani", "Haleem", "Khichuri", "Soup"];

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All");
  const [capacity, setCapacity] = useState("All");
  const [menuType, setMenuType] = useState("All");
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [locationStatus, setLocationStatus] = useState("Use location to discover nearby mosques.");
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out" });
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("iftar-theme");
    if (stored) {
      setIsDark(stored === "dark");
      document.documentElement.setAttribute("data-theme", stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    }
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("iftar-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const target = new Date("2026-03-20T00:00:00");
    const update = () => {
      const now = new Date();
      const diff = Math.max(target.getTime() - now.getTime(), 0);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, minutes, seconds });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredMosques = useMemo(() => {
    return mosques.filter((mosque) => {
      const matchesSearch = `${mosque.name} ${mosque.location}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesDistrict = district === "All" || mosque.district === district;
      const matchesCapacity =
        capacity === "All" ||
        (capacity === "<300" && mosque.capacity < 300) ||
        (capacity === "300-400" && mosque.capacity >= 300 && mosque.capacity <= 400) ||
        (capacity === ">400" && mosque.capacity > 400);
      const matchesMenu = menuType === "All" || mosque.menu.toLowerCase().includes(menuType.toLowerCase());
      return matchesSearch && matchesDistrict && matchesCapacity && matchesMenu;
    });
  }, [search, district, capacity, menuType]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (!formData.get("mosqueName") || !formData.get("address") || !formData.get("district")) {
      setFormStatus("error");
      return;
    }
    setFormStatus("success");
    form.reset();
    setTimeout(() => setFormStatus("idle"), 4000);
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Geolocation is not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus("We found your location! Showing nearest mosques."),
      () => setLocationStatus("Unable to access location. Please enable GPS permissions.")
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1711] text-white">
        <div className="flex flex-col items-center gap-6">
          <div className="relative h-24 w-24">
            <div className="absolute inset-0 rounded-full border-2 border-emerald-400 opacity-40" />
            <div className="absolute inset-2 rounded-full border-2 border-amber-400 animate-spin" />
            <div className="absolute inset-6 rounded-full bg-amber-300/30 blur-xl" />
            <Moon className="absolute inset-8 h-8 w-8 text-amber-200" />
          </div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-100">Preparing IftarConnect</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900 transition-colors duration-500 dark:text-slate-50">
      <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/80 backdrop-blur dark:border-emerald-100/10 dark:bg-[#0b1711]/80">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-200">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/60">
              <Star className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-semibold tracking-tight">IftarConnect</p>
              <p className="text-xs text-emerald-500">Find Iftar in Mosques Near You</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-200 lg:flex">
            <a href="#features" className="hover:text-emerald-600">
              Features
            </a>
            <a href="#countdown" className="hover:text-emerald-600">
              Countdown
            </a>
            <a href="#submit" className="hover:text-emerald-600">
              Submit Mosque
            </a>
            <a href="#mosques" className="hover:text-emerald-600">
              Mosques
            </a>
            <a href="#map" className="hover:text-emerald-600">
              Map
            </a>
            <a href="#admin" className="hover:text-emerald-600">
              Admin
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark((prev) => !prev)}
              className="flex items-center gap-2 rounded-full border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-500/40 dark:text-emerald-100"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {isDark ? "Light" : "Dark"} Mode
            </button>
            <button className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-0.5 hover:shadow-emerald-300 dark:shadow-emerald-900">
              <Menu className="h-4 w-4" />
              Menu
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-pattern relative overflow-hidden pt-20" id="home">
          <div className="absolute inset-0 opacity-60">
            <div className="lantern absolute left-12 top-10 h-16 w-16 rounded-full bg-amber-200/70 blur-xl" />
            <div className="lantern absolute right-20 top-24 h-12 w-12 rounded-full bg-emerald-200/60 blur-xl" />
            <div className="lantern absolute right-1/3 top-36 h-20 w-20 rounded-full bg-amber-300/50 blur-2xl" />
          </div>
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-6 pb-20 pt-10 lg:flex-row">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 flex flex-1 flex-col gap-6"
            >
              <span className="w-fit rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-100">
                Ramadan Community Platform
              </span>
              <h1 className="section-title text-4xl font-semibold leading-tight text-slate-900 dark:text-white md:text-5xl">
                Find Iftar in Mosques Near You
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-200">
                Discover mosques that are organizing Iftar during Ramadan and join your local community. Build
                connections, share information, and uplift those around you.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-200 transition hover:-translate-y-0.5 hover:shadow-emerald-300 dark:shadow-emerald-900">
                  Find Mosques
                </button>
                <button className="rounded-full border border-emerald-300 px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:border-emerald-400 dark:border-emerald-600 dark:text-emerald-100">
                  Add Mosque
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white/70 p-6 text-sm text-slate-600 shadow-lg dark:bg-[#0b1711]/70 dark:text-slate-200">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-semibold text-emerald-700 dark:text-emerald-200">{stat.value}</p>
                    <p className="text-xs uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative z-10 flex flex-1 justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="glass relative max-w-md rounded-[32px] p-8"
              >
                <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-amber-200/40 blur-2xl" />
                <div className="absolute -left-10 bottom-10 h-20 w-20 rounded-full bg-emerald-200/40 blur-2xl" />
                <div className="relative flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-emerald-600 p-3 text-white">
                        <Flame className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-white">Tonight's Featured Iftar</p>
                        <p className="text-xs text-slate-500 dark:text-slate-200">Community highlight</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-100">
                      Live
                    </span>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                    alt="Mosque"
                    className="h-48 w-full rounded-2xl object-cover shadow-xl"
                    loading="lazy"
                  />
                  <div className="space-y-2 text-sm text-slate-600 dark:text-slate-200">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">Baitul Noor Jame Masjid</p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-500" /> Gulshan Avenue, Dhaka
                    </p>
                    <p className="flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-emerald-500" /> Dates, biryani, fresh juice
                    </p>
                    <div className="flex items-center justify-between rounded-xl bg-white/70 p-3 dark:bg-[#0f2319]/70">
                      <span className="text-xs text-slate-500">Capacity</span>
                      <span className="text-sm font-semibold">450 people</span>
                    </div>
                  </div>
                  <button className="glow w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white">
                    View Details
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20" id="features">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Core Features</p>
            <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
              Built for communities to share Iftar with ease
            </h2>
            <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-200">
              IftarConnect combines live mosque listings, location intelligence, and admin moderation to deliver a
              trusted Ramadan experience.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-emerald-500/20 dark:bg-[#0b1711]/80"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg group-hover:bg-emerald-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="bg-emerald-900/5 py-20 dark:bg-emerald-950/40" id="countdown">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 lg:flex-row">
            <div className="flex-1 space-y-4" data-aos="fade-right">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Ramadan Countdown</p>
              <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                Counting down to Eid-ul-Fitr
              </h2>
              <p className="text-slate-600 dark:text-slate-200">
                Stay inspired throughout Ramadan with our live countdown and crescent moon celebration.
              </p>
              <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-200">
                <Bell className="h-4 w-4 text-emerald-500" />
                Notifications for nightly Iftar updates
              </div>
            </div>
            <div className="flex-1" data-aos="fade-left">
              <div className="glass relative rounded-[32px] p-8 text-center">
                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-amber-200/40 blur-xl" />
                <div className="absolute -left-6 bottom-6 h-16 w-16 rounded-full bg-emerald-200/40 blur-xl" />
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-600/20">
                  <div className="moon-spin flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-100/70">
                    <Moon className="h-6 w-6 text-amber-700" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 text-slate-600 dark:text-slate-200">
                  {Object.entries(countdown).map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-white/70 p-4 dark:bg-[#0f2319]/70">
                      <p className="text-2xl font-semibold text-emerald-700 dark:text-emerald-100">{value}</p>
                      <p className="text-xs uppercase tracking-widest">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20" id="mosques">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Featured Mosques</p>
                <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                  Recently submitted Iftar locations
                </h2>
              </div>
              <button className="w-fit rounded-full border border-emerald-200 px-5 py-2 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 dark:border-emerald-600 dark:text-emerald-100">
                View All Mosques
              </button>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mosques.slice(0, 3).map((mosque) => (
                <div
                  key={mosque.id}
                  className="group rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-emerald-500/20 dark:bg-[#0b1711]/80"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-2xl bg-emerald-600/15 p-3 text-emerald-700 dark:text-emerald-200">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
                      {mosque.district}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{mosque.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">{mosque.location}</p>
                  <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-200">
                    <p className="flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-emerald-500" /> {mosque.menu}
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-emerald-500" /> Capacity: {mosque.capacity} people
                    </p>
                  </div>
                  <button className="mt-6 w-full rounded-xl bg-emerald-600 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">
                    View details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-emerald-900/5 py-20 dark:bg-emerald-950/40" id="submit">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div className="space-y-6" data-aos="fade-right">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Submit Mosque</p>
                <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                  Share your mosque’s Iftar arrangements
                </h2>
                <p className="text-slate-600 dark:text-slate-200">
                  Mosque representatives can publish Iftar menus, capacity, and contact details so people can easily
                  join your community Iftar.
                </p>
                <div className="space-y-4 rounded-3xl bg-white/80 p-6 shadow-lg dark:bg-[#0b1711]/80">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Verified submissions</p>
                      <p className="text-sm text-slate-600 dark:text-slate-200">
                        All entries are reviewed by the IftarConnect admin team.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Wand2 className="h-6 w-6 text-emerald-500" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Beautiful showcase</p>
                      <p className="text-sm text-slate-600 dark:text-slate-200">
                        Upload images to highlight your Iftar arrangements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <form
                onSubmit={handleSubmit}
                className="glass space-y-5 rounded-[32px] p-8"
                data-aos="fade-left"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      Mosque Name
                    </label>
                    <input
                      name="mosqueName"
                      placeholder="Baitul Noor Jame Masjid"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      Contact Number
                    </label>
                    <input
                      name="contact"
                      placeholder="+880"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                    Location / Address
                  </label>
                  <input
                    name="address"
                    placeholder="Road 12, Dhanmondi"
                    className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      District
                    </label>
                    <select
                      name="district"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    >
                      <option value="">Select district</option>
                      {districts.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      Number of People Served
                    </label>
                    <input
                      name="capacity"
                      type="number"
                      placeholder="300"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                    Iftar Menu
                  </label>
                  <input
                    name="menu"
                    placeholder="Dates, biryani, juice"
                    className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      Google Map Location (optional)
                    </label>
                    <input
                      name="map"
                      placeholder="Map link"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-100">
                      Upload Mosque Image (optional)
                    </label>
                    <input
                      name="image"
                      type="file"
                      className="mt-2 w-full rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm text-slate-500 outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  Submit Mosque
                </button>
                {formStatus === "success" && (
                  <div className="flex items-center gap-2 rounded-2xl bg-emerald-100 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-100">
                    <CheckCircle2 className="h-4 w-4" /> Submission received! We will review shortly.
                  </div>
                )}
                {formStatus === "error" && (
                  <div className="flex items-center gap-2 rounded-2xl bg-amber-100 px-4 py-3 text-sm text-amber-700 dark:bg-amber-900/50 dark:text-amber-100">
                    <Bell className="h-4 w-4" /> Please fill in required fields.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20" id="list">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Mosque List</p>
                <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                  Explore all Iftar locations
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-300">
                <button
                  onClick={handleLocation}
                  className="flex items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 font-semibold text-emerald-700 dark:border-emerald-600 dark:text-emerald-100"
                >
                  <Compass className="h-4 w-4" /> Use my location
                </button>
                <span className="rounded-full bg-emerald-100 px-3 py-2 dark:bg-emerald-900/40">
                  {locationStatus}
                </span>
              </div>
            </div>
            <div className="grid gap-3 rounded-3xl bg-white/80 p-4 shadow-lg dark:bg-[#0b1711]/80">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3.5 h-4 w-4 text-emerald-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search mosque or location"
                    className="w-full rounded-2xl border border-emerald-100 bg-white/90 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                  />
                </div>
                <select
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                  className="rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                >
                  <option value="All">All districts</option>
                  {districts.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <select
                  value={capacity}
                  onChange={(event) => setCapacity(event.target.value)}
                  className="rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                >
                  <option value="All">Any capacity</option>
                  <option value="<300">Below 300</option>
                  <option value="300-400">300-400</option>
                  <option value=">400">Above 400</option>
                </select>
                <select
                  value={menuType}
                  onChange={(event) => setMenuType(event.target.value)}
                  className="rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                >
                  <option value="All">Any menu</option>
                  {menuTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredMosques.map((mosque) => (
                <div
                  key={mosque.id}
                  className="group rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-emerald-500/20 dark:bg-[#0b1711]/80"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-emerald-600">{mosque.district}</p>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-100">
                      {mosque.capacity} seats
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{mosque.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-200">{mosque.location}</p>
                  <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-200">
                    <p className="flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-emerald-500" /> {mosque.menu}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-emerald-500" /> {mosque.contact}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-100">
                      <MapPin className="h-4 w-4" /> View on Map
                    </button>
                    <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white">
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-emerald-900/5 py-20 dark:bg-emerald-950/40" id="map">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div className="space-y-5" data-aos="fade-right">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Interactive Map</p>
                <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                  Mosque pins with live details
                </h2>
                <p className="text-slate-600 dark:text-slate-200">
                  The map page integrates with Google Maps API to highlight nearby Iftar locations. Click on any pin to
                  view the mosque name, menu, and directions.
                </p>
                <div className="flex flex-col gap-4 rounded-3xl bg-white/80 p-5 shadow-lg dark:bg-[#0b1711]/80">
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                    <Globe2 className="h-5 w-5 text-emerald-500" /> Custom mosque icon pins
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                    <Compass className="h-5 w-5 text-emerald-500" /> Directions and distance routing
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                    <Star className="h-5 w-5 text-emerald-500" /> Live attendance updates
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[32px] border border-emerald-200 bg-white/80 p-6 shadow-xl dark:border-emerald-500/30 dark:bg-[#0b1711]/80">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-transparent to-amber-100 opacity-70 dark:from-emerald-900/40 dark:to-amber-900/30" />
                <div className="relative z-10 flex h-80 flex-col justify-between rounded-3xl border border-emerald-200/40 bg-white/70 p-6 dark:bg-[#0f2319]/70">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-emerald-600" />
                      <p className="font-semibold text-slate-900 dark:text-white">Map Preview</p>
                    </div>
                    <button className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                      Connect API
                    </button>
                  </div>
                  <div className="grid gap-4">
                    {mosques.slice(0, 2).map((mosque) => (
                      <div key={mosque.id} className="rounded-2xl bg-white/80 p-4 text-sm dark:bg-[#0b1711]/60">
                        <p className="font-semibold text-slate-900 dark:text-white">{mosque.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-300">{mosque.menu}</p>
                        <button className="mt-2 text-xs font-semibold text-emerald-600">Directions</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20" id="admin">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-4" data-aos="fade-right">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Admin Panel</p>
              <h2 className="section-title text-3xl font-semibold text-slate-900 dark:text-white">
                Secure moderation & analytics
              </h2>
              <p className="text-slate-600 dark:text-slate-200">
                IftarConnect includes an admin dashboard for approving submissions, removing spam, and tracking
                community impact. Admin login ensures data integrity.
              </p>
              <div className="grid gap-4">
                {adminTasks.map((task) => {
                  const Icon = task.icon;
                  return (
                    <div
                      key={task.title}
                      className="flex items-start gap-4 rounded-3xl bg-white/80 p-5 shadow-md dark:bg-[#0b1711]/80"
                    >
                      <div className="rounded-2xl bg-emerald-600/15 p-3 text-emerald-700 dark:text-emerald-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{task.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-200">{task.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-6 shadow-xl dark:border-emerald-500/30 dark:bg-[#0b1711]/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LayoutDashboard className="h-5 w-5 text-emerald-600" />
                  <p className="font-semibold text-slate-900 dark:text-white">Admin Login</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-100">
                  Secure
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <input
                  placeholder="Admin email"
                  className="w-full rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 dark:border-emerald-500/40 dark:bg-[#0f2319]/80"
                />
                <button className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-semibold text-white">
                  Login
                </button>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                  <span>2-factor authentication enabled</span>
                  <span className="flex items-center gap-1 text-emerald-600">
                    <ShieldCheck className="h-4 w-4" /> Admin only
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <div className="rounded-[32px] bg-emerald-600 p-10 text-white shadow-2xl shadow-emerald-200 dark:shadow-emerald-900">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-100">Social Sharing</p>
                <h3 className="section-title text-2xl font-semibold">Share IftarConnect with your community</h3>
                <p className="text-sm text-emerald-100">
                  Help more people find Iftar by sharing mosque listings on social platforms.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  <Facebook className="h-4 w-4" /> Facebook
                </button>
                <button className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  <Twitter className="h-4 w-4" /> Twitter
                </button>
                <button className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  <Instagram className="h-4 w-4" /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-100 bg-white/80 py-12 text-sm text-slate-600 dark:border-emerald-800/40 dark:bg-[#0b1711]/80 dark:text-slate-300">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-4">
          <div className="space-y-3">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">IftarConnect</p>
            <p>
              A modern Ramadan platform helping communities discover mosques offering Iftar and connect with local
              volunteers.
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-600">A Project by Md Shawon</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">About</p>
            <ul className="mt-3 space-y-2">
              <li>Purpose</li>
              <li>Community Impact</li>
              <li>Partners</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Contact</p>
            <ul className="mt-3 space-y-2">
              <li>support@iftarconnect.com</li>
              <li>+880 1700 000000</li>
              <li>Dhaka, Bangladesh</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Privacy Policy</p>
            <ul className="mt-3 space-y-2">
              <li>Security</li>
              <li>Terms of Service</li>
              <li>Data Protection</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex w-full max-w-6xl flex-col gap-2 px-6 text-xs text-slate-500 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 IftarConnect</p>
          <p>Developed by Md Shawon</p>
        </div>
      </footer>
    </div>
  );
}
