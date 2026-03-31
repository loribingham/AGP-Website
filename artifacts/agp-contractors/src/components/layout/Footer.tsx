import { Link } from "wouter";
import { Home, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook } from "react-icons/fa";

export function Footer() {
  const serviceAreas = [
    "Anderson", "Asheville", "Clemson", "Cleveland", "Conestee", 
    "Duncan", "Easley", "Fountain Inn", "Greenville", "Greer", 
    "Hendersonville", "Landrum", "Lyman", "Marietta", "Mauldin", 
    "Moore", "Piedmont", "Powdersville", "Seneca", "Simpsonville", 
    "Slater", "Taylors", "Tigerville", "Travelers Rest", "Woodruff"
  ];

  return (
    <footer className="bg-[#1E2A4A] pt-16 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group inline-flex" data-testid="link-home-footer">
              <Home className="w-7 h-7 text-primary" strokeWidth={2.5} />
              <span className="text-3xl font-bold text-white tracking-tight">
                AGP<span className="text-primary ml-1">Contractors</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Your trusted trade partner for comprehensive exterior construction packages across the Carolinas. We save builders time and money.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary"></span>
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Home</Link></li>
              <li><Link href="/services/siding" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Portfolio</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary"></span>
            </h3>
            <ul className="flex flex-col gap-4 text-gray-300">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="tel:864-625-3788" className="hover:text-white transition-colors text-lg font-medium tracking-wide">
                  864-625-3788
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="mailto:agp@agpcontractors.com" className="hover:text-white transition-colors">
                  agp@agpcontractors.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  3620 Pelham Rd. Suite 5-302<br />
                  Greenville, SC 29615
                </span>
              </li>
              <li className="pt-2">
                <a 
                  href="https://www.facebook.com/agpexteriors/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-primary text-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas */}
        <div className="border-t border-white/10 pt-8 pb-8">
          <h4 className="text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">Areas We Serve</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            {serviceAreas.join(", ")}
          </p>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2026 AGP Contractors. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
