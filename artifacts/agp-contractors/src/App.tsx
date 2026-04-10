import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BidModalProvider } from "@/contexts/BidModalContext";
import { BidModal } from "@/components/BidModal";
import { ChatWidget } from "@/components/ChatWidget";

// Pages
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Portfolio } from "@/pages/Portfolio";

// Legal Pages
import { PrivacyPolicy } from "@/pages/PrivacyPolicy";
import { TermsOfService } from "@/pages/TermsOfService";

// Service Pages
import { SidingService } from "@/pages/services/Siding";
import { RoofingService } from "@/pages/services/Roofing";
import { GuttersService } from "@/pages/services/Gutters";
import { WindowsService } from "@/pages/services/Windows";
import { DecksService } from "@/pages/services/Decks";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/portfolio" component={Portfolio} />
      
      {/* Services */}
      <Route path="/services/siding" component={SidingService} />
      <Route path="/services/roofing" component={RoofingService} />
      <Route path="/services/gutters" component={GuttersService} />
      <Route path="/services/windows" component={WindowsService} />
      <Route path="/services/decks" component={DecksService} />

      {/* Legal */}
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      
      <Route component={NotFound} />
    </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BidModalProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <BidModal />
          <ChatWidget />
          <Toaster />
        </BidModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
