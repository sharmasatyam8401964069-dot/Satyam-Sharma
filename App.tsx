
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  CheckCircle,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  Zap,
  Users,
  Award,
  Star
} from 'lucide-react';
import { SERVICES, WHY_CHOOSE_US, STEPS, BRANDS, AREAS, FAQS } from './constants.tsx';

const CONTACT_NUMBER = "+91 99999 99999"; // Placeholder
const WHATSAPP_NUMBER = "919999999999"; // Placeholder

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Service Areas', href: '#areas' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg">
            <span className="text-white font-bold text-xl">K</span>
          </div>
          <span className={`font-bold text-xl hidden sm:inline ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Krishna Appliance
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-semibold hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${CONTACT_NUMBER}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-bold transition-all flex items-center gap-2 shadow-lg hover:shadow-blue-500/30"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2 rounded-md" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className={isScrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute top-full left-0 w-full shadow-xl animate-in fade-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-700 font-bold py-2 border-b border-slate-50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a 
                href={`tel:${CONTACT_NUMBER}`}
                className="bg-blue-600 text-white p-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="bg-green-600 text-white p-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2000" 
          alt="Appliance Repair Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white space-y-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold tracking-wide uppercase">Trusted in Surat Since 2010</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Best AC & <span className="text-blue-400">Washing Machine</span> Repair Services
          </h1>
          <p className="text-xl text-blue-50/90 leading-relaxed max-w-lg">
            Experience peace of mind with Krishna Appliance Repair. We offer reliable, same-day doorstep services for all your home appliances.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`tel:${CONTACT_NUMBER}`}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 shadow-2xl shadow-blue-500/20"
            >
              <Phone className="w-6 h-6" /> Call Now
            </a>
            <a 
              href="#contact"
              className="bg-white hover:bg-slate-50 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1"
            >
              <MessageCircle className="w-6 h-6 text-blue-600" /> Book Service
            </a>
          </div>
          
          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/100/100?random=${i}`} 
                  className="w-10 h-10 rounded-full border-2 border-blue-900 shadow-lg" 
                  alt="Customer"
                />
              ))}
            </div>
            <p className="text-sm font-medium">
              <span className="text-yellow-400 block font-bold">4.9/5 Star Rating</span>
              Trusted by 10,000+ Customers in Surat
            </p>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white hover:bg-white/20 transition-all">
            <CheckCircle className="w-10 h-10 text-green-400 mb-4" />
            <h3 className="text-lg font-bold mb-1 text-blue-100">60 Min Response</h3>
            <p className="text-white/70 text-sm">We value your time. Guaranteed fast arrival.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white mt-8 hover:bg-white/20 transition-all">
            <ShieldCheck className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="text-lg font-bold mb-1 text-blue-100">Original Spares</h3>
            <p className="text-white/70 text-sm">100% genuine parts for long-lasting repairs.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white hover:bg-white/20 transition-all">
            <Award className="w-10 h-10 text-yellow-400 mb-4" />
            <h3 className="text-lg font-bold mb-1 text-blue-100">Fixed Warranty</h3>
            <p className="text-white/70 text-sm">Up to 3 months guarantee on all repairs.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white mt-8 hover:bg-white/20 transition-all">
            <Users className="w-10 h-10 text-green-400 mb-4" />
            <h3 className="text-lg font-bold mb-1 text-blue-100">Expert Team</h3>
            <p className="text-white/70 text-sm">Highly trained and certified technicians.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="bg-blue-600 absolute -top-4 -left-4 w-24 h-24 rounded-3xl z-0 opacity-10"></div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1621905252507-b3528c4ed30a?auto=format&fit=crop&q=80&w=800" 
                alt="Expert Technician at Work" 
                className="rounded-2xl shadow-xl w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&q=80&w=800" 
                alt="Smiling Customer with Appliance" 
                className="rounded-2xl shadow-xl w-full h-full object-cover aspect-square mt-8 hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-3xl shadow-2xl z-20 text-white">
              <div className="text-4xl font-black">15+</div>
              <div className="text-sm font-bold uppercase tracking-wider">Years of Service</div>
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <div className="inline-block bg-blue-50 text-blue-600 font-bold px-4 py-1 rounded-full text-sm uppercase tracking-widest">
                Our Story
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                Krishna Appliance Repair: <span className="text-blue-600">Surat's Number One</span> Service Experts
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Welcome to <strong>Krishna Appliance Repair</strong>, your trusted partner for high-quality appliance maintenance and repair in Surat. Since our founding in 2010, we have dedicated ourselves to one simple goal: providing the fastest and most reliable doorstep repair services for households across Surat.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                With a specialized focus on ACs, washing machines, and refrigerators, our certified technicians are equipped with modern diagnostic tools to fix issues right the first time. We pride ourselves on transparency, honesty, and professional integrity.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-3 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50 hover:bg-blue-50 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                  <Star className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To deliver unparalleled appliance repair experiences through skilled craftsmanship, original spare parts, and a customer-first approach.
                </p>
              </div>
              <div className="space-y-3 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-blue-50 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To redefine home service standards in Gujarat by becoming the most reliable and affordable technician network for every home.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Stats Row */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Award className="w-8 h-8" />, label: "Certified Technicians", val: "25+" },
            { icon: <Users className="w-8 h-8" />, label: "Happy Households", val: "10,000+" },
            { icon: <CheckCircle className="w-8 h-8" />, label: "Repair Success Rate", val: "99.2%" },
            { icon: <MapPin className="w-8 h-8" />, label: "Areas Covered", val: "All Surat" }
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-2 p-8 rounded-3xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
              <div className="text-blue-600 flex justify-center mb-4 transform group-hover:scale-110 transition-transform">{stat.icon}</div>
              <div className="text-3xl font-black text-slate-900">{stat.val}</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-blue-100 text-blue-700 font-bold px-4 py-1 rounded-full text-sm">
            OUR EXPERTISE
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900">Appliance Repair Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Professional doorstep solutions for all your essential home appliances. We fix it or it's free inspection!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 flex flex-col h-full hover:-translate-y-2">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>
              <button className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 order-2 lg:order-1">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-8">Why Choose Krishna Appliance Repair?</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors group">
                <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <span className="font-bold text-slate-800 leading-tight">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 order-1 lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/5 rounded-full scale-110"></div>
            <img 
              src="https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&q=80&w=800" 
              alt="Technician Service Guarantee" 
              className="rounded-3xl shadow-2xl relative z-10 w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold mb-4">Simple & Hassle-Free Process</h2>
          <p className="text-slate-400">Get your appliance fixed in five simple steps.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {STEPS.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 h-full hover:bg-slate-700/50 transition-all">
                <div className="text-blue-500 font-black text-6xl mb-4 opacity-20 group-hover:opacity-40 transition-opacity">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
              {idx < 4 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <span className="text-blue-500 font-bold">→</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Brands: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-12">We Repair All Major Brands</h3>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-60">
          {BRANDS.map((brand) => (
            <span key={brand} className="text-2xl font-black text-slate-400 hover:text-blue-600 transition-colors cursor-default select-none">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceAreas: React.FC = () => {
  return (
    <section id="areas" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl shadow-blue-900/5 relative overflow-hidden border border-slate-100">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <MapPin className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-4xl font-extrabold text-slate-900">Serving All Areas of Surat</h2>
            <p className="text-lg text-slate-600">
              We provide professional doorstep appliance repair services in all major neighborhoods of Surat:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {AREAS.map((area) => (
                <span key={area} className="bg-blue-50 text-blue-800 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/3">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <p className="text-slate-600">Common questions about our repair services. For more specific inquiries, feel free to call our support team.</p>
          <div className="mt-8">
            <a href={`tel:${CONTACT_NUMBER}`} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
              Call Support <span className="text-xl">→</span>
            </a>
          </div>
        </div>
        <div className="lg:w-2/3 space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className={`border rounded-2xl transition-all ${openIndex === idx ? 'border-blue-200 bg-blue-50/30 shadow-lg' : 'border-slate-100 hover:border-blue-100'}`}>
              <button 
                className="w-full text-left p-6 flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="font-bold text-slate-900 text-lg">{faq.question}</span>
                {openIndex === idx ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-slate-400" />}
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', area: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', service: '', area: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-blue-600 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-400 rounded-full opacity-30 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 shadow-2xl border border-white/20">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-4xl font-extrabold text-slate-900">Get Expert Repair Service Today</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Facing issues with your AC, Fridge, or Washing Machine? Don't wait. Fill out the form or call us directly for an immediate technician dispatch.
            </p>
            <div className="space-y-4">
              <a 
                href={`tel:${CONTACT_NUMBER}`}
                className="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-slate-50 transition-colors"
              >
                <div className="bg-blue-100 p-4 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6 text-blue-600 group-hover:text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400">CALL OUR SUPPORT</div>
                  <div className="text-2xl font-black text-slate-900">{CONTACT_NUMBER}</div>
                </div>
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-slate-50 transition-colors"
              >
                <div className="bg-green-100 p-4 rounded-2xl group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400">WHATSAPP CHAT</div>
                  <div className="text-2xl font-black text-slate-900">Instant Booking</div>
                </div>
              </a>
            </div>
          </div>
          <div className="lg:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700">Your Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700">Mobile Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 Phone"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Appliance Type</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Select Service Needed</option>
                  <option value="AC Repair">AC Service & Repair</option>
                  <option value="Washing Machine">Washing Machine Repair</option>
                  <option value="Fridge Repair">Refrigerator Repair</option>
                  <option value="Microwave">Microwave Repair</option>
                  <option value="Other">Other Appliances</option>
                </select>
              </div>
              <button 
                type="submit"
                disabled={submitted}
                className={`w-full ${submitted ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-2`}
              >
                {submitted ? 'Booking Confirmed! ✅' : 'Book Doorstep Service'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="font-bold text-2xl tracking-tight">Krishna Appliance Repair</span>
            </div>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              We are Surat's leading home appliance service provider since 2010. Offering high-quality repair solutions with verified technicians and genuine spare parts.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-blue-400">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition-colors">Our Services</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#areas" className="hover:text-blue-500 transition-colors">Service Areas</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-blue-400">Contact Details</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-2 font-bold"><Phone className="w-4 h-4" /> <a href={`tel:${CONTACT_NUMBER}`}>{CONTACT_NUMBER}</a></li>
              <li className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> <a href={`https://wa.me/${WHATSAPP_NUMBER}`}>WhatsApp Support</a></li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Surat, Gujarat, India</li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">© 2024 Krishna Appliance Repair Surat. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-blue-500">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500">Service Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <AboutUs />
      <Brands />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <ServiceAreas />
      <ContactForm />
      <FAQ />
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 lg:hidden w-[92%] max-w-sm">
        <div className="bg-white/95 backdrop-blur p-2 rounded-2xl shadow-2xl border border-slate-200 flex gap-2">
          <a 
            href={`tel:${CONTACT_NUMBER}`}
            className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="flex-1 bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
