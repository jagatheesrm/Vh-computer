import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { useCategories } from '@/hooks/useProducts';
import { CONTACT } from '@/config/contact';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const location = useLocation();
  const { data: categories } = useCategories(); // Fetch categories

  const isActive = (path: string) => location.pathname === path;

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in your products.`, '_blank');
  };

  // Static Links
  const navLinks = [
    { name: 'Home', path: '/' },
    // Categories will be inserted here
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      {/* Top Bar - Optional, can be removed if cleaner look desired, keeping for contact info */}
      <div className="bg-primary text-primary-foreground py-1">
        <div className="container-custom flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <a href={CONTACT.phone.link} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{CONTACT.phone.display}</span>
            </a>
          </div>
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>WhatsApp Us</span>
          </button>
        </div>
      </div>

      <div className="container-custom py-4">
        <div className="flex items-center justify-between gap-4">

          {/* 1. Left: Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 mr-4 md:mr-8">
            {/* Logo Icon */}
            <img
              src="/favicon.ico"
              alt="VH Computers Logo"
              className="w-10 h-10 object-contain"
            />

            {/* Logo Text */}
            <div className="flex flex-col leading-none">
              <h1 className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
                <span className="text-red-600">V</span>H <span className="text-secondary">COMPUTERS</span>
              </h1>
            </div>
          </Link>

          {/* 2. Center: Navigation Menu */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-6">
            <Link to="/" className={`nav-link text-sm font-medium ${isActive('/') ? 'text-primary border-b-2 border-primary' : 'text-foreground hover:text-primary transition-colors'}`}>
              Home
            </Link>


            <Link to="/about" className={`nav-link text-sm font-medium ${isActive('/about') ? 'text-primary border-b-2 border-primary' : 'text-foreground hover:text-primary transition-colors'}`}>
              About
            </Link>

            {/* Dynamic Parent Categories */}
            {categories?.map((category) => (
              <div key={category.slug} className="relative group/parent">
                <Link
                  to={`/category/${category.slug}`}
                  className={`nav-link flex items-center gap-1 text-sm font-medium py-2 ${isActive(`/category/${category.slug}`) ? 'text-primary border-b-2 border-primary' : 'text-foreground hover:text-primary transition-colors'}`}
                >
                  {category.name}
                  {category.children && category.children.length > 0 && <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover/parent:rotate-180" />}
                </Link>

                {/* Mega Menu / Dropdown */}
                {category.children && category.children.length > 0 && (
                  <div className="absolute top-full left-0 mt-0 w-[600px] -translate-x-1/3 bg-card border border-border rounded-lg shadow-lg z-50 opacity-0 invisible group-hover/parent:opacity-100 group-hover/parent:visible transition-all duration-200 p-6 grid grid-cols-2 gap-6">
                    {category.children.map((child: any) => (
                      <div key={child.slug} className="flex flex-col gap-2">
                        <Link
                          to={`/category/${child.slug}`}
                          className="font-semibold text-sm text-foreground hover:text-primary transition-colors flex items-center justify-between"
                        >
                          {child.name}
                        </Link>

                        {/* Level 3 */}
                        {child.children && child.children.length > 0 && (
                          <div className="flex flex-col gap-1 pl-0 border-l-2 border-primary/10 pl-3">
                            {child.children.map((grandChild: any) => (
                              <Link
                                key={grandChild.slug}
                                to={`/category/${grandChild.slug}`}
                                className="text-xs text-muted-foreground hover:text-primary transition-colors py-0.5"
                              >
                                {grandChild.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link to="/contact" className={`nav-link text-sm font-medium ${isActive('/contact') ? 'text-primary border-b-2 border-primary' : 'text-foreground hover:text-primary transition-colors'}`}>
              Contact
            </Link>
          </nav>

          {/* 3. Right: Search & Mobile Toggle */}
          <div className="flex items-center gap-4 justify-end flex-shrink-0 md:min-w-[250px]">
            {/* Desktop Search */}
            <div className="hidden md:flex relative w-full max-w-xs">
              <input
                type="text"
                placeholder="Search for computers, laptops, printers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 rounded-full border border-border bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                aria-label="Search"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary">
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Search Toggle */}
            <button
              className="md:hidden text-foreground hover:text-primary"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-1 text-foreground"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input Expansion */}
        {isMobileSearchOpen && (
          <div className="md:hidden mt-3 animate-fade-in-down">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 rounded-lg border border-border bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                autoFocus
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card animate-fade-in h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="container-custom py-4 flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 px-4 rounded-lg transition-colors font-medium ${isActive('/') ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'}`}
            >
              Home
            </Link>

            {categories?.map((category) => (
              <MobileCategoryItem key={category.slug} category={category} setIsMenuOpen={setIsMenuOpen} />
            ))}

            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 px-4 rounded-lg transition-colors font-medium ${isActive('/about') ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'}`}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 px-4 rounded-lg transition-colors font-medium ${isActive('/contact') ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'}`}
            >
              Contact
            </Link>

            {/* WhatsApp removed from desktop header, but maybe useful to keep in mobile menu? 
                User said "Remove CTA Button: Completely remove 'Enquire Now' button from the navigation bar". 
                I will remove it from the NAV BAR proper. I'll leave the small one in the top bar (contact strip) as that seems to be standard top-bar info, not the CTA button they referred to.
            */}
          </nav>
        </div>
      )}
    </header>
  );
};

// Helper Component for Recursion
const MobileCategoryItem = ({ category, setIsMenuOpen }: { category: any, setIsMenuOpen: (val: boolean) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren = category.children && category.children.length > 0;

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between py-3 px-4 rounded-lg transition-colors text-foreground hover:bg-muted group">
        <Link
          to={`/category/${category.slug}`}
          onClick={() => setIsMenuOpen(false)}
          className="flex-1 font-medium group-hover:text-primary transition-colors"
        >
          {category.name}
        </Link>
        {hasChildren && (
          <button onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }} className="p-2">
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {hasChildren && isOpen && (
        <div className="ml-4 border-l-2 border-border pl-4 flex flex-col gap-1 mb-2 animate-fade-in-down">
          {category.children.map((child: any) => (
            <MobileCategoryItem key={child.slug} category={child} setIsMenuOpen={setIsMenuOpen} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Header;
