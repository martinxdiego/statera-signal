import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const NavLinks = () => (
    <>
      <button onClick={() => scrollToSection('problem')} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
        Problem
      </button>
      <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
        Services
      </button>
      <button onClick={() => scrollToSection('process')} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
        Process
      </button>
      <button onClick={() => scrollToSection('tech')} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
        Technology
      </button>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M2 12h5l3-9 4 18 3-9h5" />
             </svg>
          </div>
          <Link href="/" className="font-semibold text-xl tracking-tight text-foreground">
            Statera Signal
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
          <Button 
            onClick={() => scrollToSection('contact')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
          >
            Request Audit
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-8">
                <NavLinks />
                <Button onClick={() => scrollToSection('contact')} className="w-full mt-4">
                  Request Audit
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
