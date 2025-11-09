import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark text-white overflow-hidden scroll-smooth">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative flex flex-col justify-center items-center text-center h-screen px-6 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://newscenter.lbl.gov/wp-content/uploads/2022/11/2022_Electric-Trucks_iStock-879265016.jpg')",
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/60 to-dark"></div>

        {/* Floating Neon Glows */}
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/25 blur-[120px] rounded-full"
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-secondary/25 blur-[120px] rounded-full"
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Hero Content */}
        <motion.h2
          className="relative text-5xl md:text-6xl font-heading mb-6 bg-linear-to-l from-primary via-secondary to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Book Smarter. Manage Better.
        </motion.h2>

        <motion.p
          className="relative text-gray-300 max-w-2xl mb-10 text-lg md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Fruden helps you handle bookings, payments, and customer management
          seamlessly — anytime, anywhere.
        </motion.p>

        <motion.a
          href="#about"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-8 py-3 rounded-lg bg-primary text-dark font-semibold shadow-lg hover:shadow-[0_0_25px_#00FFFF] transition"
        >
          Explore More ↓
        </motion.a>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-primary via-secondary to-pink-400 opacity-100"></div>
      <section
      
        id="about"
        className="relative py-24 px-8 text-center bg-linear-to-b from-[#0b0b0b] via-[#111] to-[#0b0b0b]"
      >
        <motion.h3
          className="text-3xl font-heading mb-8 text-primary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          About Fruden
        </motion.h3>

        <motion.p
          className="max-w-4xl mx-auto text-gray-300 text-lg leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Fruden is a modern platform designed to simplify the way you handle
          bookings, manage customers, and process payments. Whether you're a
          business owner, freelancer, or service provider, Fruden empowers you
          with automation, analytics, and a seamless digital experience that
          feels effortless — all wrapped in a beautiful, responsive design.
        </motion.p>

        {/* Subtle glow decoration */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-l from-primary via-secondary to-pink-400 opacity-100"></div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section
        id="features"
        className="py-24 px-8 bg-linear-to-b from-dark to-[#111] text-center"
      >
        <motion.h3
          className="text-3xl font-heading mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Why Choose Fruden?
        </motion.h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            title="Smart Bookings"
            desc="Automate and manage bookings effortlessly with real-time updates."
          />
          <FeatureCard
            title="Secure Payments"
            desc="Fast, safe, and encrypted transactions for peace of mind."
          />
          <FeatureCard
            title="Seamless Management"
            desc="Track customers, sales, and analytics with intuitive dashboards."
          />
        </div>
      </section>

      {/* ===== CALL TO ACTION SECTION ===== */}
      <section
        id="cta"
        className="relative py-32 px-8 text-center bg-linear-to-r from-primary/10 via-dark to-secondary/10"
      >
        <motion.h3
          className="text-4xl font-heading mb-6 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Ready to Get Started?
        </motion.h3>
        <motion.p
          className="text-gray-300 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Join thousands of users simplifying their work with Fruden.
        </motion.p>
        <motion.a
          href="/register"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 rounded-lg bg-primary text-dark font-semibold shadow-lg hover:shadow-[0_0_30px_#00FFFF] transition"
        >
          Create Account
        </motion.a>
      </section>

      {/* ===== FOOTER ===== */}
      <Footer />
    </div>
  );
}
