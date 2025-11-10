import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AnimatedTextCycle from "@/components/ui/animated-text-cycle";
import { Car, Sparkles, Shield, Clock, Star, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function EnhancedHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Hero Section with Animated Text */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(0,0,0,0))]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <Badge className="mb-6 bg-purple-500/20 text-purple-300 border-purple-500/30">Premium Car Detailing</Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Your <AnimatedTextCycle words={["car", "vehicle", "ride", "automobile"]} className="text-purple-400" interval={3000} /> deserves the best
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Professional detailing services that make your vehicle shine like never before
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 px-8 py-6 text-lg group">
              Book Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg">
              View Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">Our Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Premium Packages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Car className="w-12 h-12" />, title: "Exterior Detailing", price: "$149", features: ["Hand Wash", "Clay Bar", "Polish", "Wax"] },
              { icon: <Sparkles className="w-12 h-12" />, title: "Interior Detailing", price: "$199", features: ["Vacuum", "Shampoo", "Leather Care", "Odor Removal"], popular: true },
              { icon: <Shield className="w-12 h-12" />, title: "Paint Protection", price: "$599", features: ["Ceramic Coating", "Paint Correction", "PPF", "5 Year Warranty"] }
            ].map((service, i) => (
              <Card key={i} className={`bg-white/5 backdrop-blur-lg border-white/10 hover:bg-white/10 transition-all hover:scale-105 ${service.popular ? 'ring-2 ring-purple-500' : ''}`}>
                {service.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2"><Badge className="bg-purple-600">Most Popular</Badge></div>}
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">{service.icon}</div>
                  <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-white mb-6">{service.price}</div>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((f, j) => (
                      <li key={j} className="flex items-center text-gray-300">
                        <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center mr-3">
                          <div className="w-2 h-2 rounded-full bg-purple-500" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">Select Package</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Clock />, title: "Fast Service", desc: "Same-day available" },
              { icon: <Shield />, title: "Quality Guaranteed", desc: "100% satisfaction" },
              { icon: <Star />, title: "Expert Team", desc: "Certified professionals" },
              { icon: <Sparkles />, title: "Premium Products", desc: "Top-tier products" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4 text-purple-400">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0">
            <CardHeader>
              <CardTitle className="text-4xl text-white text-center mb-4">Ready to Transform Your Car?</CardTitle>
              <p className="text-xl text-white/90 text-center">Book your appointment today</p>
            </CardHeader>
            <CardContent className="text-center">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg">
                Book Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8 text-white">
                <div className="flex items-center gap-2"><Phone className="w-5 h-5" /> +1 234 567 890</div>
                <div className="flex items-center gap-2"><Mail className="w-5 h-5" /> info@detailingmafia.com</div>
                <div className="flex items-center gap-2"><MapPin className="w-5 h-5" /> New York, NY</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
