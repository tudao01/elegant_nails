import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export default function NailSalonLanding() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center space-x-2">
            <h1 className="text-3xl font-bold text-foreground">Elegant Nails</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-accent/10 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Beautiful Nails,
            <br />
            <span className="text-primary">Beautiful You</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional nail care and stunning nail art designs.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Our Work</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 9 }, (_, i) => (
                <div key={i} className="aspect-square bg-card rounded-lg overflow-hidden">
                  <img
                    src={`/gallery/nail_${i + 1}.jpg`}
                    alt={`Nail design ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        {/* Location & Contact Info */}
      <section className="py-16 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Visit Us</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-foreground mb-4">Location</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <a
                        href="https://maps.app.goo.gl/ezpsxg65cfQcqsq68"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        2240 E Lohman Ave suite 2
                        <br />
                        Las Cruces, NM 88001
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <a href="tel:+1234567890" className="text-foreground hover:text-primary transition-colors">
                      (575) 888-8080
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-foreground mb-4">Hours</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Monday - Saturday</span>
                    <span className="text-muted-foreground">9:30 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Sunday</span>
                    <span className="text-muted-foreground">12:00 PM - 6:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      </footer>
    </div>
  )
}
