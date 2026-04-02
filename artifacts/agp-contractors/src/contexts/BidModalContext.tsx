import { createContext, useContext, useState, type ReactNode } from "react";

interface BidModalContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const BidModalContext = createContext<BidModalContextValue | null>(null);

export function BidModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <BidModalContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </BidModalContext.Provider>
  );
}

export function useBidModal() {
  const ctx = useContext(BidModalContext);
  if (!ctx) throw new Error("useBidModal must be used inside BidModalProvider");
  return ctx;
}
