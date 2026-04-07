import { motion, useScroll, useTransform } from "motion/react";
import { 
  Scissors, 
  Bath, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Instagram, 
  ChevronRight,
  Heart,
  CheckCircle2
} from "lucide-react";
import { useRef } from "react";

const IMAGES = {
  hero: "https://vetic-img.s3.ap-south-1.amazonaws.com/website/Website-Astro/grooming_page/Hero%2Bimage%2Bmobile.webp",
  salon1: "https://content3.jdmagicbox.com/v2/comp/temp/r7/022pxx22.xx22.240418020442.g7r7/catalogue/-gtj4ho6zlm.jpg",
  salon2: "https://content.jdmagicbox.com/v2/comp/mumbai/j2/022pxx22.xx22.230831182741.v9j2/catalogue/premium-pets-clinic-and-pet-grooming-salon-dombivli-east-thane-pet-clinics-52qrdlyguw.jpg",
  logo: "https://img1.wsimg.com/isteam/ip/edf8e4a7-71de-4723-aeae-bf32e22d6e5b/blob-953b061.png"
};

const SERVICES = [
  {
    title: "Bathing & Blow Dry",
    description: "Deep cleansing bath with premium shampoos followed by a gentle blow dry.",
    icon: Bath,
  },
  {
    title: "Haircuts & Styling",
    description: "Breed-specific cuts and creative styling by our expert groomers.",
    icon: Scissors,
  },
  {
    title: "Nail & Paw Care",
    description: "Careful trimming and filing to keep paws healthy and floors scratch-free.",
    icon: Sparkles,
  },
  {
    title: "Hygiene Care",
    description: "Ear cleaning, basic dental check, and sanitary trimming for overall health.",
    icon: ShieldCheck,
  },
  {
    title: "De-shedding",
    description: "Specialized treatments to reduce shedding and keep coats shiny.",
    icon: Heart,
  },
  {
    title: "Flea & Tick",
    description: "Safe and effective treatments to keep your pets pest-free.",
    icon: CheckCircle2,
  }
];

export default function App() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-6 py-3 shadow-sm">
          <div className="flex items-center gap-2">
            <img 
              src={IMAGES.logo} 
              alt="Pawhub Logo" 
              className="h-8 w-auto rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-xl tracking-tight">Pawhub</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-brand-accent transition-colors">Services</a>
            <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
            <a href="#gallery" className="hover:text-brand-accent transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Location</a>
          </div>

          <button className="bg-brand-charcoal text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand-accent transition-all duration-300 shadow-lg shadow-brand-charcoal/10">
            Book Appointment
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ opacity, scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={IMAGES.hero} 
            alt="Happy pet being groomed" 
            className="w-full h-full object-cover brightness-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-cream/20 to-brand-cream" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6 border border-white/50 shadow-sm">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold tracking-wider uppercase">4.9 Star Rated Pet Spa</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] text-balance">
              Premium Grooming for Your <span className="text-brand-accent italic">Furry Friends</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the finest pet spa in Bandra. We provide professional, gentle, and aesthetic grooming services tailored to your pet's needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-brand-charcoal text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-brand-accent transition-all duration-300 group flex items-center justify-center gap-2">
                View Services
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white text-brand-charcoal border border-gray-200 px-8 py-4 rounded-full text-lg font-bold hover:border-brand-accent transition-all duration-300">
                Call 077770 93338
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Luxury Spa Services for Every Breed
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
              From basic hygiene to full breed-specific styling, our certified groomers handle your pets with love and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl border border-gray-100 bg-brand-cream/30 hover:bg-white hover:shadow-2xl hover:shadow-brand-accent/5 transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-6 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-500">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Specialty Section */}
      <section id="about" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl"
              >
                <img 
                  src={IMAGES.salon1} 
                  alt="Inside Pawhub Studio" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-sage/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-brand-accent/20 rounded-full blur-3xl" />
            </div>

            <div>
              <span className="text-brand-sage font-bold uppercase tracking-widest text-xs mb-4 block">Why Pawhub?</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                A Safe Haven for Your Anxious Pets
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-sage/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-brand-sage" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Highly Rated Excellence</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">With a 4.9⭐ rating from over 70 reviews, our commitment to quality is proven by our happy clients.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Hygienic & Aesthetic</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Our studio is designed to be clean, safe, and Instagram-worthy. We maintain the highest standards of sanitation.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-charcoal/5 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-brand-charcoal" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Gentle Handling</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Our staff is trained to handle anxious pets with patience and love, ensuring a stress-free experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Inside the Studio</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Take a look at our premium setup and some of our happy furry clients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="rounded-[2rem] overflow-hidden aspect-video shadow-xl"
            >
              <img src={IMAGES.salon2} alt="Pet grooming area" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="rounded-[2rem] overflow-hidden aspect-video shadow-xl"
            >
              <img src={IMAGES.salon1} alt="Reception area" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-cream rounded-[3rem] p-10 md:p-20 border border-brand-accent/10 shadow-inner relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-bold mb-8">Visit Us in Bandra</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-brand-accent mt-1" />
                    <div>
                      <p className="font-bold mb-1">Location</p>
                      <p className="text-gray-600 text-sm">Ground Floor, 42, Waroda Rd, Ranwar, Bandra West, Mumbai – 400050</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-brand-accent mt-1" />
                    <div>
                      <p className="font-bold mb-1">Timings</p>
                      <p className="text-gray-600 text-sm">Open daily: 10:00 AM – 8:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-brand-accent mt-1" />
                    <div>
                      <p className="font-bold mb-1">Contact</p>
                      <p className="text-gray-600 text-sm">077770 93338</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10 flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all">
                    <Star className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all" />
                    <input type="text" placeholder="Pet's Name" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all" />
                  </div>
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all" />
                  <textarea placeholder="How can we help?" rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all resize-none"></textarea>
                  <button className="w-full bg-brand-charcoal text-white py-4 rounded-xl font-bold hover:bg-brand-accent transition-all">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-sage/5 rounded-full -ml-32 -mb-32" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <img 
              src={IMAGES.logo} 
              alt="Pawhub Logo" 
              className="h-6 w-auto rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-lg tracking-tight">Pawhub</span>
          </div>
          <p className="text-gray-400 text-xs uppercase tracking-widest mb-4">© 2026 Pawhub Pet Grooming Studio. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-xs font-medium text-gray-500">
            <a href="#" className="hover:text-brand-accent">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent">Terms of Service</a>
            <a href="#" className="hover:text-brand-accent">Refund Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
