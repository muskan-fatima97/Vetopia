"use client";

import { motion } from "framer-motion";
import { PawPrint, Syringe, Scissors, Stethoscope } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "General Checkups",
    desc: "Comprehensive health checkups for your pets to ensure they’re happy & healthy.",
    icon: Stethoscope,
  },
  {
    title: "Vaccinations",
    desc: "Keep your pets protected with routine and advanced vaccinations.",
    icon: Syringe,
  },
  {
    title: "Surgery",
    desc: "Safe and professional surgical care with modern facilities.",
    icon: PawPrint,
  },
  {
    title: "Grooming",
    desc: "Professional grooming services to keep pets clean, stylish, and comfortable.",
    icon: Scissors,
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-muted relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-foreground"
        >
          Our <span className="text-primary">Services</span>
        </motion.h2>
        <p className="mt-4 text-muted-foreground">
          From wellness checkups to advanced treatments, we’ve got everything
          your pet needs.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-xl hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="p-4 rounded-full bg-primary/10 text-primary w-fit mx-auto mb-4">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="mt-2 text-muted-foreground text-sm">
                      {service.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
