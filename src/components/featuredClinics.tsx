"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

const clinics = [
  {
    name: "Happy Paws Vet Clinic",
    location: "Lahore, Johar Town",
    hours: "Mon-Sat, 9am-8pm",
    icon: Stethoscope,
  },
  {
    name: "Pet Care Hospital",
    location: "Karachi, DHA Phase 5",
    hours: "24/7 Emergency",
    icon: Stethoscope,
  },
  {
    name: "Animal Wellness Center",
    location: "Islamabad, F-7 Markaz",
    hours: "Mon-Fri, 10am-6pm",
    icon: Stethoscope,
  },
];

export default function FeaturedClinics() {
  return (
    <section className="py-20 bg-background relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-foreground"
        >
          Featured <span className="text-primary">Clinics</span>
        </motion.h2>
        <p className="mt-4 text-muted-foreground">
          Explore top-rated veterinary clinics across Pakistan, trusted by pet
          owners.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinics.map((clinic, i) => {
            const Icon = clinic.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6 text-left">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold">{clinic.name}</h3>
                    </div>
                    <div className="mt-4 flex items-center text-muted-foreground gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{clinic.location}</span>
                    </div>
                    <div className="mt-2 flex items-center text-muted-foreground gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{clinic.hours}</span>
                    </div>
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
