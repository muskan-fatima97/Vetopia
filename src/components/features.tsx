import { PawPrint, CalendarDays, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: PawPrint,
    title: "Trusted Vets",
    description:
      "Connect only with verified and experienced veterinarians near you.",
  },
  {
    icon: CalendarDays,
    title: "Easy Appointments",
    description:
      "Book appointments online without waiting in long queues.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description:
      "Your pet’s health is safe with our secure and reliable platform.",
  },
]

export function Features() {
  return (
    <section className="relative pb-20 bg-gradient-to-br from-background via-white to-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-12">
          Why Choose <span className="text-primary">Our Platform?</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="group rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <CardContent className="flex flex-col items-center p-8">
                <feature.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-2 text-text-dark">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
