import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <p className="section-subtitle mb-4 animate-fade-up">Get in Touch</p>
          <h1 className="section-title mb-6 animate-fade-up animation-delay-200">Contact Us</h1>
          <div className="divider-gold animate-fade-up animation-delay-400" />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-fade-up">
              <h2 className="font-display text-2xl md:text-3xl tracking-wider text-foreground mb-8">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2 tracking-wider uppercase">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2 tracking-wider uppercase">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 tracking-wider uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your email address"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 tracking-wider uppercase">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 tracking-wider uppercase">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button type="submit" className="btn-hero">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="animate-fade-up animation-delay-200">
              <h2 className="font-display text-2xl md:text-3xl tracking-wider text-foreground mb-8">
                Visit Our Showroom
              </h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      123 Luxury Avenue<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">Phone</h3>
                    <p className="text-muted-foreground">
                      +91 98765 43210<br />
                      +91 98765 43211
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">Email</h3>
                    <p className="text-primary">contact@pixrityjewellers.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Saturday: 10:00 AM - 8:00 PM<br />
                      Sunday: 11:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Book Appointment */}
              <div className="mt-12 p-8 bg-card border border-border">
                <h3 className="font-display text-xl tracking-wider text-foreground mb-4">
                  Private Viewing
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  Experience our exclusive collections in a private setting. 
                  Book an appointment with our jewelry consultants.
                </p>
                <button className="text-primary text-sm tracking-[0.15em] uppercase hover:underline">
                  Schedule Appointment →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
