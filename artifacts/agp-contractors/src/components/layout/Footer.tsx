import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#253252] pt-16 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex mb-6" data-testid="link-home-footer">
              <img
                src="/images/agp-logo-transparent.png"
                alt="AGP Contractors"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-2">The One Partner Advantage™</p>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              One contractor. One call. Complete exterior. Roofing, siding, gutters, windows, and decks—serving builders in Upstate SC and Western NC.
            </p>
            <a
              href="https://www.bbb.org/us/sc/greenville/profile/gutters/agp-contractors-llc-0673-90007129"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AGP Contractors LLC BBB Business Review"
              className="inline-block mt-5 opacity-90 hover:opacity-100 transition-opacity"
            >
              <img
                src="/images/bbb-badge.webp"
                alt="BBB Accredited Business A+ Rating"
                className="h-20 w-auto"
              />
            </a>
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
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> About</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary"></span>
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/services/siding" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Siding</Link></li>
              <li><Link href="/services/roofing" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Roofing</Link></li>
              <li><Link href="/services/gutters" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Gutters</Link></li>
              <li><Link href="/services/windows" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Windows & Doors</Link></li>
              <li><Link href="/services/decks" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><span className="text-primary text-xs">▶</span> Decks & Porches</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary"></span>
            </h3>
            <ul className="flex flex-col gap-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 border border-primary/40 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-white" />
                </span>
                <a href="tel:864-351-3727" className="hover:text-white transition-colors text-lg font-medium tracking-wide">
                  864-351-3727
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 border border-primary/40 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-white" />
                </span>
                <a href="mailto:agp@agpcontractors.com" className="hover:text-white transition-colors">
                  agp@agpcontractors.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 border border-primary/40 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-white" />
                </span>
                <span>
                  3620 Pelham Rd.<br />
                  Suite 5-302<br />
                  Greenville, SC 29615
                </span>
              </li>
              <li className="pt-2 flex items-center gap-3">
                <a 
                  href="https://www.facebook.com/agpexteriors" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-primary text-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/agpcontractors/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-primary text-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2026 AGP Contractors. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
