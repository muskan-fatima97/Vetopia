"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center bg-gradient-to-r from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero_4.jpg"
          alt="Happy pets"
          className="h-full w-full object-cover opacity-30"
        />
        {/* Animated gradient overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-gradient-to-r from-blue-400/30 via-transparent to-purple-400/30 animate-gradient-x"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-foreground drop-shadow-lg"
        >
          Caring for <span className="text-primary">Your Pets</span> Made Easy
        </motion.h1>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground"
        >
          Discover trusted veterinary clinics near you and book appointments
          effortlessly.
        </motion.p>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg max-w-xl mx-auto hover:shadow-xl transition"
        >
          <Input
            type="text"
            placeholder="Search for clinics or vets..."
            className="rounded-l-full border-none focus:ring-2 focus:ring-primary px-4 py-3 flex-1"
          />
          <Button className="rounded-r-full bg-primary text-white px-6 py-3 flex items-center gap-2 hover:scale-105 transition">
            <Search size={18} /> Search
          </Button>
        </motion.div>

        {/* CTA button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-4 text-lg rounded-full shadow-xl hover:shadow-2xl transition"
            >
              Find a Vet Near You 🐾
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Cursor glow effect */}
      <motion.div
        className="absolute w-72 h-72 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"
        animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        style={{ top: "20%", left: "15%" }}
      />
    </section>
  );
}
