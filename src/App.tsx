/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Wifi, 
  Coffee, 
  ShieldCheck, 
  Users, 
  Bed, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook,
  ChevronRight,
  Star,
  Menu,
  X
} from 'lucide-react';

const AMENITIES = [
  { icon: Wifi, name: 'High-Speed Wi-Fi', desc: 'Stay connected for work and studies.' },
  { icon: Coffee, name: 'Home-style Meals', desc: 'Nutritious and delicious meals included.' },
  { icon: ShieldCheck, name: 'Secure Living', desc: 'CCTV and 24/7 security for peace of mind.' },
  { icon: Users, name: 'Community Living', desc: 'A friendly environment for residents.' },
  { icon: Bed, name: 'Furnished Rooms', desc: 'Ready-to-move-in comfortable spaces.' },
  { icon: MapPin, name: 'Prime Location', desc: 'Heart of Cleve Colony, Shillong.' },
];

const ROOMS = [
  {
    name: 'Standard Shared Room',
    price: '₹7,500',
    image: 'https://picsum.photos/seed/shillong-students/800/600',
    features: [
      'Comfortable Shared Living',
      '2 Nutritious Meals Daily',
      'Individual Wardrobes',
      'High-Speed Wi-Fi Access',
      '24/7 Water & Power Backup'
    ]
  }
];

const OWNER = {
  name: "Mr. Raingam",
  role: "Founder & Manager",
  bio: "A dedicated host with a deep commitment to providing a safe and homely environment. Mr. Raingam personally oversees the daily operations to ensure the highest standards of comfort for all residents.",
  image: "https://picsum.photos/seed/owner-portrait/600/600"
};

const GUESTS = [
  { name: "Peiya Longleng", profession: "Student, St. Edmund's College", seniority: "Senior" },
  { name: "Chuingahan Rainam", profession: "Student, St. Edmund's College", seniority: "Mid-Senior" },
  { name: "Gaisingam Kamei", profession: "Student, St. Edmund's College", seniority: "Resident" },
  { name: "Chinaoyo Kashung", profession: "Student, St. Anthony's College", seniority: "Junior" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const address = "House No. 9, Cleve Colony, Shillong, Meghalaya 793003";
  const googleMapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.123456789012!2d91.8888888!3d25.5777777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37507e8f8f8f8f8f%3A0x8f8f8f8f8f8f8f8f!2sCleve%20Colony%2C%20Shillong%2C%20Meghalaya!5e0!3m2!1sen!2sin!4v1710680000000!5m2!1sen!2sin`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-serif font-bold tracking-tight text-stone-900">
                RAINGAM<span className="text-emerald-600"> PG.</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">About</a>
              <a href="#rooms" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Rooms</a>
              <a href="#amenities" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Amenities</a>
              <a href="#location" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Location</a>
              <button className="bg-stone-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-all">
                Inquire Now
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-stone-200 px-4 py-6 space-y-4"
          >
            <a href="#about" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#rooms" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Rooms</a>
            <a href="#amenities" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Amenities</a>
            <a href="#location" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Location</a>
            <button className="w-full bg-stone-900 text-white py-3 rounded-xl font-medium">Inquire Now</button>
          </motion.div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/pg-hero/1920/1080" 
              alt="Raingam PG" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6">
                Premium PG in Shillong
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
                Comfortable Living <br />Simplified.
              </h1>
              <p className="text-xl text-stone-200 max-w-2xl mb-10 leading-relaxed">
                Experience a hassle-free stay at Raingam PG. 
                Located in the serene Cleve Colony, we provide a secure and 
                homely environment for students and professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                  Check Vacancy <ChevronRight size={20} />
                </button>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all">
                  View Rooms
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/pg-about/800/1000" 
                  alt="PG Interior" 
                  className="rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-emerald-600 text-white p-8 rounded-2xl hidden lg:block">
                  <p className="text-4xl font-serif font-bold mb-1">Safe</p>
                  <p className="text-sm font-medium opacity-80">Secure & Homely</p>
                </div>
              </div>
              
              <div>
                <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">About Raingam PG</h2>
                <h3 className="text-4xl font-serif font-bold text-stone-900 mb-6 leading-tight">
                  The perfect home for focused students and professionals.
                </h3>
                <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                  Raingam PG offers a premium living experience in the quiet, 
                  upscale neighborhood of Cleve Colony. We understand the needs 
                  of those away from home, providing clean rooms, nutritious 
                  meals, and a peaceful atmosphere.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-3xl font-serif font-bold text-stone-900 mb-1">24/7</p>
                    <p className="text-sm text-stone-500 font-medium">Security & Power</p>
                  </div>
                  <div>
                    <p className="text-3xl font-serif font-bold text-stone-900 mb-1">2</p>
                    <p className="text-sm text-stone-500 font-medium">Meals Provided</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Owner Section */}
        <section className="py-24 bg-stone-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">Meet the Owner</h2>
                <h3 className="text-4xl font-serif font-bold mb-6">{OWNER.name}</h3>
                <p className="text-xl text-stone-300 italic mb-8">"{OWNER.role}"</p>
                <p className="text-lg text-stone-400 leading-relaxed mb-8">
                  {OWNER.bio}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <ShieldCheck className="text-emerald-400" />
                  </div>
                  <p className="text-stone-300 font-medium">Personalized care and 24/7 support</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-3xl overflow-hidden border-8 border-white/5">
                  <img 
                    src={OWNER.image} 
                    alt={OWNER.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center -z-10 animate-pulse" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section id="rooms" className="py-24 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Monthly Rentals</h2>
              <h3 className="text-4xl font-serif font-bold text-stone-900">Available Accommodations</h3>
            </div>

            <div className="flex justify-center">
              {ROOMS.map((room, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 max-w-md w-full"
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={room.image} 
                      alt={room.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-xl font-serif font-bold text-stone-900">{room.name}</h4>
                      <p className="text-emerald-600 font-bold">{room.price}<span className="text-stone-400 text-sm font-normal">/month</span></p>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {room.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-stone-600 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="w-full py-3 rounded-xl border border-stone-200 font-medium text-stone-900 hover:bg-stone-900 hover:text-white transition-all">
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Guest List Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Our Community</h2>
              <h3 className="text-4xl font-serif font-bold text-stone-900">Meet Our Residents</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {GUESTS.map((guest, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-200 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                      {guest.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">{guest.name}</h4>
                      <p className="text-xs text-stone-500 uppercase tracking-wider">{guest.profession}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-stone-200">
                    <span className="text-xs text-stone-400">Seniority</span>
                    <span className="text-sm font-medium text-stone-700">{guest.seniority}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section id="amenities" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-16">
              <div className="lg:col-span-1">
                <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Features</h2>
                <h3 className="text-4xl font-serif font-bold text-stone-900 mb-6">Everything you need for a perfect stay.</h3>
                <p className="text-stone-600 mb-8">
                  We've thought of every detail to make your stay in Shillong as 
                  comfortable and convenient as possible.
                </p>
                <button className="flex items-center gap-2 text-stone-900 font-bold hover:gap-4 transition-all">
                  See all amenities <ChevronRight size={20} />
                </button>
              </div>
              
              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
                {AMENITIES.map((item, idx) => (
                  <div key={idx} className="p-8 rounded-3xl bg-stone-50 border border-stone-100">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                      <item.icon size={24} />
                    </div>
                    <h4 className="text-lg font-bold text-stone-900 mb-2">{item.name}</h4>
                    <p className="text-stone-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="py-24 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Find Us</h2>
                <h3 className="text-4xl font-serif font-bold text-stone-900 mb-8">In the heart of Cleve Colony</h3>
                
                <div className="space-y-8 mb-10">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                      <MapPin className="text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">Address</h4>
                      <p className="text-stone-600">{address}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                      <Phone className="text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">Phone</h4>
                      <p className="text-stone-600">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                      <Mail className="text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">Email</h4>
                      <p className="text-stone-600">hello@raingamhostel.com</p>
                    </div>
                  </div>
                </div>

                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Cleve+Colony+Shillong+House+No+9" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all"
                >
                  Open in Google Maps
                </a>
              </div>

              <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <iframe
                  src={googleMapsUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Raingam Hostel Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter/CTA */}
        <section className="py-24 bg-emerald-900 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">Looking for a long-term stay?</h2>
            <p className="text-emerald-100 text-lg mb-10 opacity-80">
              Join our community and experience the best of Shillong living. 
              Inquire today for availability and special student discounts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-80"
              />
              <button className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all">
                Get Details
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <span className="text-2xl font-serif font-bold tracking-tight text-white mb-6 block">
                RAINGAM<span className="text-emerald-600"> PG.</span>
              </span>
              <p className="max-w-sm leading-relaxed">
                The premier Paying Guest accommodation in Shillong, offering a blend of 
                traditional hospitality and modern comfort for long-term residents.
              </p>
            </div>
            
            <div>
              <h5 className="text-white font-bold mb-6">Quick Links</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#about" className="hover:text-emerald-500 transition-colors">About Us</a></li>
                <li><a href="#rooms" className="hover:text-emerald-500 transition-colors">Our Rooms</a></li>
                <li><a href="#amenities" className="hover:text-emerald-500 transition-colors">Amenities</a></li>
                <li><a href="#location" className="hover:text-emerald-500 transition-colors">Location</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold mb-6">Follow Us</h5>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-widest">
            <p>© 2026 Raingam PG. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
