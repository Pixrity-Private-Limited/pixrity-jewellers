import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Pixrity Jewellers" className="w-10 h-10" />
              <div>
                <span className="font-display text-lg tracking-[0.3em] text-foreground">
                  PIXRITY
                </span>
                <span className="block text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
                  Jewellers
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Transforming experiences. Crafting timeless pieces that celebrate life's precious moments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-wider text-foreground mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "Collections", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm tracking-wide"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wider text-foreground mb-6">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>123 Luxury Avenue</p>
              <p>Mumbai, India 400001</p>
              <p className="text-primary">contact@pixrityjewellers.com</p>
            </div>
          </div>
        </div>

        <div className="divider-gold my-12" />

        <div className="text-center">
          <p className="text-muted-foreground text-sm tracking-wider">
            © 2025 Pixrity Jewellers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
