import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Home, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-[#1E2A4A] ${
        isScrolled ? "shadow-lg py-2" : "py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50 relative group" data-testid="link-home">
          <Home className="w-6 h-6 text-primary" strokeWidth={2.5} />
          <span className="text-2xl font-bold text-white tracking-tight">
            AGP<span className="text-primary ml-1">Contractors</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div 
            className="relative group"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button 
              className="flex items-center gap-1 text-white hover:text-primary transition-colors font-medium py-2"
              data-testid="nav-services"
            >
              Services <ChevronDown className="w-4 h-4" />
            </button>
            
            <div className={`absolute top-full left-0 w-64 bg-white rounded-md shadow-xl py-2 transition-all duration-200 origin-top-left ${servicesOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
              <Link href="/services/siding" className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary transition-colors">Siding</Link>
              <Link href="/services/roofing" className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary transition-colors">Roofing</Link>
              <Link href="/services/gutters" className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary transition-colors">Gutters</Link>
              <Link href="/services/windows" className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary transition-colors">Windows & Doors</Link>
              <Link href="/services/decks" className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary transition-colors">Decks & Porches</Link>
            </div>
          </div>
          
          <Link href="/about" className="text-white hover:text-primary transition-colors font-medium">About Us</Link>
          <Link href="/portfolio" className="text-white hover:text-primary transition-colors font-medium">Portfolio</Link>
          <Link href="/contact" className="text-white hover:text-primary transition-colors font-medium">Contact</Link>
        </nav>

        <div className="hidden md:block">
          <Button asChild className="bg-primary hover:bg-primary/90 text-white gap-2 font-bold px-6">
            <Link href="/contact" data-testid="button-request-bid-header">
              <Phone className="w-4 h-4" />
              Request a Bid
            </Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white z-50 relative"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-[#1E2A4A] z-40 flex flex-col pt-24 px-6 transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-6 text-xl">
          <div className="border-b border-white/10 pb-4">
            <div className="text-white/70 text-sm mb-4 font-semibold uppercase tracking-wider">Services</div>
            <div className="flex flex-col gap-4 pl-4 border-l border-white/20">
              <Link href="/services/siding" className="text-white font-medium">Siding</Link>
              <Link href="/services/roofing" className="text-white font-medium">Roofing</Link>
              <Link href="/services/gutters" className="text-white font-medium">Gutters</Link>
              <Link href="/services/windows" className="text-white font-medium">Windows & Doors</Link>
              <Link href="/services/decks" className="text-white font-medium">Decks & Porches</Link>
            </div>
          </div>
          <Link href="/about" className="text-white font-medium">About Us</Link>
          <Link href="/portfolio" className="text-white font-medium">Portfolio</Link>
          <Link href="/contact" className="text-white font-medium">Contact</Link>
          
          <Button asChild className="bg-primary hover:bg-primary/90 text-white gap-2 font-bold mt-4 py-6 text-lg">
            <Link href="/contact">
              <Phone className="w-5 h-5" />
              Request a Bid
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
