import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-24 md:py-32 mt-20">
        {/* Left Side - Text */}
        <div className="max-w-lg text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Find the Best <span className="text-primary">Veterinary Care</span> 
            <br /> Near You
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Connecting pet owners with trusted vets in your area. 
            Easy appointments, reliable services, and peace of mind for your pets.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg shadow-md">
              Book Appointment
            </Button>
            <Button 
              variant="outline" 
              className="px-6 py-3 rounded-lg border-secondary text-secondary hover:bg-secondary/10"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mb-10 md:mb-0">
          <Image 
            src="/hero_3.jpg" 
            alt="Vet with pets illustration"
            width={520}
            height={420}
            className="rounded-2xl shadow-xl"
            priority
          />
        </div>
      </section>
    </main>
  )
}
