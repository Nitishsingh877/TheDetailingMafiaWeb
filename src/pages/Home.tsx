import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in">
            The Detailing Mafia
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Premium Car Detailing Services
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Book Now
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Exterior Detailing", desc: "Complete exterior wash and polish" },
              { title: "Interior Detailing", desc: "Deep cleaning and conditioning" },
              { title: "Paint Protection", desc: "Ceramic coating and PPF" }
            ].map((service, i) => (
              <Card key={i} className="p-6 bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
