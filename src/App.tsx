/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter,
  Shield,
  Sparkles,
  Stethoscope,
  HeartPulse,
  Calendar,
  Plus,
  Minus,
  Quote
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            Lumina<span className="text-brand-600">Dental</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-brand-500/25 hover:scale-105 active:scale-95">
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-slate-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-brand-50/50 rounded-l-[100px] hidden lg:block" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-200/20 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-brand-700" />
              <span>Voted #1 Clinic in the Community</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              A Brighter Smile <br />
              <span className="text-brand-600">Starts with Care.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Experience world-class dental care in a warm, community-focused environment. From routine checkups to advanced smile design, we're here for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 group">
                Book Your Visit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                View Our Services
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                    className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-slate-500 font-medium">500+ Happy Patients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl shadow-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Dental Clinic" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 z-20 glass p-5 rounded-3xl shadow-xl max-w-[200px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900">Safe Care</span>
              </div>
              <p className="text-xs text-slate-500">Advanced sterilization protocols for your safety.</p>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-12 -right-6 z-20 glass p-5 rounded-3xl shadow-xl max-w-[200px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center">
                  <Calendar className="text-brand-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900">Easy Booking</span>
              </div>
              <p className="text-xs text-slate-500">Schedule your appointment in under 2 minutes.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Dental Implants",
      desc: "Permanent, natural-looking solutions for missing teeth using state-of-the-art technology.",
      icon: <Plus className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Orthodontics",
      desc: "Straighten your smile with modern braces or clear aligners tailored to your lifestyle.",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Smile Design",
      desc: "Custom cosmetic treatments including veneers and whitening for your perfect smile.",
      icon: <Sparkles className="w-8 h-8" />,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "General Dentistry",
      desc: "Comprehensive checkups, cleanings, and preventative care for the whole family.",
      icon: <Stethoscope className="w-8 h-8" />,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Oral Surgery",
      desc: "Expert surgical care for wisdom teeth, extractions, and complex dental needs.",
      icon: <HeartPulse className="w-8 h-8" />,
      color: "bg-rose-50 text-rose-600"
    },
    {
      title: "Emergency Care",
      desc: "Same-day appointments for urgent dental issues. We're here when you need us most.",
      icon: <Phone className="w-8 h-8" />,
      color: "bg-orange-50 text-orange-600"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <p className="text-4xl font-extrabold text-slate-900 mb-6">Comprehensive Care for Every Smile</p>
          <p className="text-lg text-slate-600">We combine advanced technology with a gentle touch to provide the best dental experience in the community.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] border border-slate-100 hover:border-brand-100 hover:shadow-2xl hover:shadow-brand-500/10 transition-all group"
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
              <a href="#" className="inline-flex items-center gap-2 text-brand-600 font-bold group/link">
                Learn More
                <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DoctorIntro = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=800" 
                alt="Dr. Sarah Mitchell" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass p-8 rounded-[32px] shadow-xl max-w-xs">
              <p className="text-brand-600 font-bold text-sm uppercase tracking-wider mb-2">Lead Dentist</p>
              <h4 className="text-2xl font-bold text-slate-900 mb-1">Dr. Sarah Mitchell</h4>
              <p className="text-slate-500 text-sm">DDS, MS - 15+ Years Experience</p>
            </div>
          </div>

          <div>
            <h2 className="text-brand-600 font-bold tracking-widest uppercase text-sm mb-4">Meet Your Doctor</h2>
            <p className="text-4xl font-extrabold text-slate-900 mb-8 leading-tight">Expertise You Can Trust, <br />Care You Can Feel.</p>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Dr. Sarah Mitchell has dedicated her career to providing the community with high-quality dental care that is both accessible and comfortable.
              </p>
              <p>
                With a focus on minimally invasive techniques and patient education, she ensures that every visit is stress-free and every treatment plan is personalized.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">Certified Expert</h5>
                  <p className="text-sm text-slate-500">Board certified specialist</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">Modern Tech</h5>
                  <p className="text-sm text-slate-500">Latest dental equipment</p>
                </div>
              </div>
            </div>

            <button className="mt-12 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-3">
              Read Full Bio
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const cases = [
    { name: "Smile Restoration", type: "Implants", img: "https://picsum.photos/seed/dent1/600/400" },
    { name: "Teeth Straightening", type: "Invisalign", img: "https://picsum.photos/seed/dent2/600/400" },
    { name: "Cosmetic Whitening", type: "Whitening", img: "https://picsum.photos/seed/dent3/600/400" },
    { name: "Full Reconstruction", type: "Veneers", img: "https://picsum.photos/seed/dent4/600/400" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-brand-600 font-bold tracking-widest uppercase text-sm mb-4">Transformations</h2>
        <p className="text-4xl font-extrabold text-slate-900 mb-6">Real Results, Real Smiles</p>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">See how we've helped our patients regain their confidence through expert dental care.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cases.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="group relative rounded-3xl overflow-hidden shadow-lg aspect-[3/4]"
          >
            <img 
              src={item.img} 
              alt={item.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-brand-400 font-bold text-xs uppercase tracking-widest mb-1">{item.type}</span>
              <h4 className="text-white font-bold text-xl">{item.name}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "James Wilson",
      role: "Local Business Owner",
      text: "I've always been nervous about the dentist, but Dr. Mitchell and her team made me feel completely at ease. The results of my implant surgery are incredible!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Teacher",
      text: "The best dental experience I've ever had. Modern, clean, and the staff is so friendly. My kids actually look forward to their checkups now!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      text: "Extremely professional and efficient. I love the online booking system and the transparent pricing. Highly recommend Lumina Dental.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-brand-600 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-200 font-bold tracking-widest uppercase text-sm mb-4">Testimonials</h2>
          <p className="text-4xl font-extrabold text-white">What Our Patients Say</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-[32px]"
            >
              <Quote className="text-brand-200 w-10 h-10 mb-6 opacity-50" />
              <div className="flex text-amber-400 mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-white text-lg leading-relaxed mb-8 italic">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={`https://picsum.photos/seed/rev${idx}/100/100`} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full border-2 border-brand-300"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="text-white font-bold">{review.name}</h5>
                  <p className="text-brand-200 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you accept dental insurance?",
      a: "Yes, we accept most major PPO insurance plans. Our team will handle all the paperwork and help you maximize your benefits."
    },
    {
      q: "How often should I visit the dentist?",
      a: "We generally recommend a professional cleaning and checkup every six months to maintain optimal oral health and catch issues early."
    },
    {
      q: "Do you offer emergency dental services?",
      a: "Absolutely. We reserve time in our daily schedule for emergency patients. If you're in pain, call us immediately."
    },
    {
      q: "What payment options do you provide?",
      a: "We offer flexible payment plans, including interest-free financing through CareCredit, as well as all major credit cards."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-600 font-bold tracking-widest uppercase text-sm mb-4">Common Questions</h2>
          <p className="text-4xl font-extrabold text-slate-900">Everything You Need to Know</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border rounded-3xl transition-all ${openIndex === idx ? 'border-brand-200 bg-brand-50/30' : 'border-slate-100 bg-white'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-slate-900">{faq.q}</span>
                {openIndex === idx ? <Minus className="text-brand-600" /> : <Plus className="text-slate-400" />}
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-brand-600 font-bold tracking-widest uppercase text-sm mb-4">Get In Touch</h2>
            <p className="text-4xl font-extrabold text-slate-900 mb-8">We'd Love to Hear <br />From You</p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Phone className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                  <p className="text-slate-600">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Mail className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                  <p className="text-slate-600">hello@luminadental.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Visit Us</h4>
                  <p className="text-slate-600">123 Wellness Way, Suite 100 <br />Community City, ST 12345</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Clock className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Opening Hours</h4>
                  <p className="text-slate-600">Mon - Fri: 8:00 AM - 6:00 PM <br />Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:shadow-md transition-all">
                <Instagram />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:shadow-md transition-all">
                <Facebook />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:shadow-md transition-all">
                <Twitter />
              </a>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="(555) 000-0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-brand-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/25">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 rounded-[48px] overflow-hidden h-[400px] shadow-2xl relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858070cc2fef03%3A0xd6476adc73f551!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Clinic Location"
          ></iframe>
          <div className="absolute inset-0 bg-brand-900/10 pointer-events-none group-hover:bg-transparent transition-colors" />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Lumina<span className="text-brand-400">Dental</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8">
              Providing world-class dental care with a personal touch. Your smile is our passion and your comfort is our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Our Services</a></li>
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-brand-400 transition-colors">Gallery</a></li>
              <li><a href="#faq" className="hover:text-brand-400 transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Orthodontics</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Smile Design</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">General Dentistry</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Emergency Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-6">Subscribe for dental tips and exclusive offers.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-slate-800 border-none rounded-xl px-4 py-3 w-full focus:ring-2 focus:ring-brand-500" />
              <button className="bg-brand-600 p-3 rounded-xl hover:bg-brand-700 transition-colors">
                <ArrowRight className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 Lumina Dental Care. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <DoctorIntro />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button className="bg-brand-600 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-bounce">
          <Calendar className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
