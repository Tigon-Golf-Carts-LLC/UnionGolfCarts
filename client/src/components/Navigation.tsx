import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UNION_COUNTY_LOCATIONS } from "@/data/unionCountyLocations";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/union-county-new-jersey", label: "Union County" },
    { path: "/inventory", label: "Sales" },
    { path: "/rentals", label: "Rentals" },
    { path: "/services", label: "Service" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <div className="cursor-pointer flex items-center space-x-3">
                <img 
                  src="/attached_assets/union golf carts (1)_1759256386937.png" 
                  alt="Union Golf Carts - Union County New Jersey" 
                  className="h-20 w-auto"
                />
                <div className="text-xl font-bold text-[#0e2e55]" style={{lineHeight: '1.1'}}>
                  UNION<br />
                  GOLF CARTS
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-gray-900 font-semibold"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Municipalities Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  Municipalities
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="max-h-96 overflow-y-auto">
                  {UNION_COUNTY_LOCATIONS.map((location) => (
                    <DropdownMenuItem key={location.slug} asChild>
                      <Link href={location.url} className="w-full">
                        {location.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              
              {/* About Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  About
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/about" className="w-full">
                      About Us
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/financing" className="w-full">
                      Financing
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/eco-impact" className="w-full">
                      Eco-Impact Calculator
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center space-x-4">
              <a href="tel:1-908-555-0123">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium">
                  Call 1-908-555-0123
                </Button>
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`px-3 py-2 text-base font-medium transition-colors ${
                        isActive(item.path)
                          ? "text-gray-900 font-semibold"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {/* Mobile Municipalities Section */}
                  <div className="border-t pt-4">
                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Municipalities
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {UNION_COUNTY_LOCATIONS.slice(0, 10).map((location) => (
                        <Link
                          key={location.slug}
                          href={location.url}
                          className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {location.name}
                        </Link>
                      ))}
                      <Link
                        href="/union-county-new-jersey"
                        className="block px-3 py-2 text-base font-semibold text-blue-600 hover:text-blue-800"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        View All Towns →
                      </Link>
                    </div>
                  </div>
                  
                  {/* Mobile About Section */}
                  <div className="border-t pt-4">
                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      About
                    </div>
                    <Link
                      href="/about"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About Us
                    </Link>
                    <Link
                      href="/financing"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Financing
                    </Link>
                    <Link
                      href="/eco-impact"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Eco-Impact Calculator
                    </Link>
                  </div>
                  
                  <div className="border-t pt-4 mt-4">
                    <a href="tel:1-908-555-0123">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                        Call 1-908-555-0123
                      </Button>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}