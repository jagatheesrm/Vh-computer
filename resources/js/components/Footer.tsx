import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin, ChevronRight, MessageCircle } from 'lucide-react';
import { useCategories } from '@/hooks/useProducts';
import { CONTACT } from '@/config/contact';

const Footer = () => {
    const { data: categories } = useCategories();

    // Helper for WhatsApp link
    const handleWhatsAppClick = () => {
        window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in VH Computers products.`, '_blank');
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0F172A] border-t border-slate-800 pt-16 pb-8 text-slate-100">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

                    {/* Column 1: Brand Info */}
                    <div className="flex flex-col gap-4">
                        <Link to="/" className="flex flex-col leading-none">
                            <h2 className="text-2xl font-bold text-white tracking-tight">
                                VH <span className="text-secondary">COMPUTERS</span>
                            </h2>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Your trusted store for computers, laptops, printers & accessories in Tamil Nadu.
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                            <button onClick={handleWhatsAppClick} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <MessageCircle className="w-5 h-5" />
                            </button>
                            <a href="https://www.instagram.com/vh.computers?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.facebook.com/vhcomputersmadurai" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
                        <ul className="flex flex-col gap-3">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Desktops', path: '/category/desktops' },
                                { name: 'Laptops', path: '/category/laptops' },
                                { name: 'Printers', path: '/category/printers' },
                                { name: 'Contact', path: '/contact' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-slate-400 hover:text-primary transition-colors text-sm flex items-center gap-1 group"
                                    >
                                        <ChevronRight className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Categories */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Categories</h3>
                        <ul className="flex flex-col gap-3">
                            {categories?.slice(0, 6).map((category) => (
                                <li key={category.slug}>
                                    <Link
                                        to={`/category/${category.slug}`}
                                        className="text-slate-400 hover:text-primary transition-colors text-sm flex items-center gap-1 group"
                                    >
                                        <ChevronRight className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                <span className="text-slate-400 text-sm leading-relaxed">
                                    {CONTACT.address.full}
                                </span>
                            </li>
                            <li>
                                <a href={CONTACT.phone.link} className="flex items-center gap-3 text-slate-400 hover:text-primary transition-colors text-sm">
                                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span>{CONTACT.phone.display}</span>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:info@vhcomputers.com" className="flex items-center gap-3 text-slate-400 hover:text-primary transition-colors text-sm">
                                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span>info@vhcomputers.com</span>
                                </a>
                            </li>
                            <li>
                                <button onClick={handleWhatsAppClick} className="flex items-center gap-3 text-slate-400 hover:text-primary transition-colors text-sm">
                                    <div className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center text-white flex-shrink-0">
                                        <MessageCircle className="w-3 h-3" />
                                    </div>
                                    <span className="font-semibold text-white">Chat on WhatsApp</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 text-center sm:flex sm:justify-between sm:text-left">
                    <p className="text-sm text-slate-500">
                        &copy; {currentYear} VH Computers. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
