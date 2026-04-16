import { Link } from 'react-router';
import { Package, MessageSquare, Search, QrCode, Users, MapPin, ChevronDown, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { BorderGlow } from '../components/BorderGlow';
import { BlurText } from '../components/BlurText';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function Landing() {
  const [scrollY, setScrollY] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Package,
      title: 'Report Lost Items',
      description: 'Submit lost item reports with details and photos.',
      gradient: 'from-[#c084fc] to-[#f472b6]',
    },
    {
      icon: MapPin,
      title: 'Report Found Items',
      description: 'Help others by posting found belongings.',
      gradient: 'from-[#f472b6] to-[#38bdf8]',
    },
    {
      icon: Search,
      title: 'Smart Search',
      description: 'Search items by category and location.',
      gradient: 'from-[#38bdf8] to-[#c084fc]',
    },
    {
      icon: MessageSquare,
      title: 'Offline Chat',
      description: 'Message students safely without exposing contact info.',
      gradient: 'from-[#c084fc] to-[#a78bfa]',
    },
    {
      icon: QrCode,
      title: 'QR Code Tracking',
      description: 'Each item gets a unique QR code for easy tracking.',
      gradient: 'from-[#a78bfa] to-[#f472b6]',
    },
    {
      icon: Users,
      title: 'Campus Community',
      description: 'Only college students can access the platform.',
      gradient: 'from-[#f472b6] to-[#38bdf8]',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Post Lost Item',
      description: 'Report your lost item with details and photos',
      icon: '📝',
    },
    {
      number: '02',
      title: 'Someone Finds It',
      description: 'Another student posts the found item',
      icon: '🔍',
    },
    {
      number: '03',
      title: 'Connect & Return',
      description: 'Chat and arrange to reunite with your belongings',
      icon: '🤝',
    },
  ];

  return (
    <div className="w-full bg-black overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen pt-32 pb-20 px-4 overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute top-0 left-1/4 w-96 h-96 bg-[#9d4edd] rounded-full filter blur-3xl opacity-10 animate-meshBubble"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
            }}
          />
          <div
            className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#f472b6] rounded-full filter blur-3xl opacity-10 animate-gentleGlow"
            style={{
              transform: `translateY(${-scrollY * 0.3}px)`,
            }}
          />
          <div
            className="absolute bottom-0 left-1/2 w-96 h-96 bg-[#38bdf8] rounded-full filter blur-3xl opacity-10 animate-subtleBlink"
            style={{
              transform: `translateY(${scrollY * 0.2}px)`,
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-8">
              <div className="space-y-4 animate-fadeIn">
                <div className="inline-block px-4 py-2 rounded-full bg-[#9d4edd]/10 border border-[#9d4edd]/30 text-[#e4c1f9]">
                  🚀 Campus Lost & Found Platform
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-[#9d4edd] via-[#f472b6] to-[#38bdf8] bg-clip-text text-transparent">
                    Lost Something?
                  </span>
                  <br />
                  <span className="text-gray-100">We Got You</span>
                </h1>
                <BlurText
                  text="Connect with your campus community to find lost belongings and help others reunite with theirs."
                  delay={80}
                  animateBy="words"
                  direction="top"
                  stepDuration={0.3}
                  className="text-xl text-gray-400"
                />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="group px-8 py-4 rounded-full bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white font-semibold hover:shadow-2xl hover:shadow-[#9d4edd]/50 hover:scale-105 transition-all transform"
                >
                  Report Lost Item
                  <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
                <Link
                  to="/browse"
                  className="group px-8 py-4 rounded-full border-2 border-[#9d4edd] text-[#e4c1f9] font-semibold hover:bg-[#9d4edd]/10 hover:shadow-lg hover:shadow-[#9d4edd]/30 transition-all"
                >
                  Browse Found Items
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {[
                  { number: '500+', label: 'Items Listed' },
                  { number: '1000+', label: 'Students' },
                  { number: '200+', label: 'Items Returned' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#9d4edd] to-[#f472b6] bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Animated Hero Visual */}
            <div className="hidden lg:flex justify-center items-center relative h-96">
              <div className="relative w-full h-full">
                {/* Floating Cards */}
                {[
                  { delay: 0, x: 0, y: 0 },
                  { delay: 2, x: 100, y: -50 },
                  { delay: 4, x: -100, y: 50 },
                ].map((card, i) => (
                  <div
                    key={i}
                    className="absolute w-40 h-48 rounded-lg backdrop-blur-md border border-[#9d4edd]/30 bg-[#9d4edd]/10 p-4 shadow-xl animate-float"
                    style={{
                      animationDelay: `${card.delay}s`,
                      transform: `translate(${card.x}px, ${card.y}px)`,
                    }}
                  >
                    <div className="w-full h-24 bg-gradient-to-br from-[#9d4edd] to-[#f472b6] rounded mb-2" />
                    <div className="h-2 bg-gray-600 rounded mb-2" />
                    <div className="h-2 bg-gray-700 rounded w-4/5" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown size={32} className="text-[#9d4edd]" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-4">
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#9d4edd] rounded-full filter blur-3xl opacity-10 animate-meshBubble" />
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#f472b6] rounded-full filter blur-3xl opacity-10 animate-gentleGlow" />
        </div>

        <div className="relative z-10 container mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-20">
            <BlurText
              text="Powerful Features"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.35}
              className="text-5xl lg:text-6xl font-bold text-white mb-6"
            />
            <BlurText
              text="Everything you need to find lost items and help your campus community."
              delay={80}
              animateBy="words"
              direction="top"
              stepDuration={0.25}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            />
          </div>

          {/* Features Grid - Smooth Animation */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                  className="group cursor-pointer"
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <BorderGlow
                    gradientFrom={feature.gradient.split(' ')[1]}
                    gradientTo={feature.gradient.split(' ')[3]}
                    animated={true}
                  >
                    <div className="p-8 space-y-6 h-full flex flex-col justify-between">
                      {/* Icon & Title */}
                      <div className="space-y-4">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center transform group-hover:scale-110 transition-transform`}
                        >
                          <Icon size={32} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all">
                            {feature.title}
                          </h3>
                          <p className="text-gray-400 text-sm mt-3">
                            {feature.description}
                          </p>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="pt-4 border-t border-[#9d4edd]/20">
                        <div className="flex items-center gap-2 text-[#9d4edd] opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all">
                          <span className="text-sm font-semibold">Learn more</span>
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </BorderGlow>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <BlurText
              text="How It Works"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.35}
              className="text-5xl lg:text-6xl font-bold text-white mb-6"
            />
            <BlurText
              text="Simple steps to find or return lost items on campus."
              delay={80}
              animateBy="words"
              direction="top"
              stepDuration={0.25}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#9d4edd] via-[#f472b6] to-[#38bdf8] opacity-20 transform -translate-y-1/2" />

            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-8 relative">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  {/* Step Circle */}
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#f472b6] flex items-center justify-center text-4xl border-4 border-black group-hover:shadow-2xl group-hover:shadow-[#9d4edd]/50 transition-all transform group-hover:scale-110">
                      {step.icon}
                    </div>
                  </div>

                  {/* Step Content */}
                  <BorderGlow
                    gradientFrom="#c084fc"
                    gradientTo="#f472b6"
                    animated={true}
                  >
                    <div className="p-6 text-center">
                      <div className="text-5xl font-bold text-[#9d4edd] mb-4 opacity-20">
                        {step.number}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-400">{step.description}</p>
                    </div>
                  </BorderGlow>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#9d4edd] rounded-full filter blur-3xl opacity-10 animate-meshBubble" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f472b6] rounded-full filter blur-3xl opacity-10 animate-gentleGlow" />
        </div>

        <div className="relative z-10 container mx-auto max-w-4xl text-center">
          <BlurText
            text="Ready to Find Your Stuff?"
            delay={100}
            animateBy="words"
            direction="top"
            stepDuration={0.35}
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
          />
          <BlurText
            text="Join thousands of students who have successfully reunited with their belongings."
            delay={80}
            animateBy="words"
            direction="top"
            stepDuration={0.25}
            className="text-xl text-gray-400 mb-8"
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white font-semibold hover:shadow-2xl hover:shadow-[#9d4edd]/50 hover:scale-105 transition-all transform"
            >
              Get Started Free
            </Link>
            <Link
              to="/browse"
              className="px-8 py-4 rounded-full border-2 border-[#9d4edd] text-[#e4c1f9] font-semibold hover:bg-[#9d4edd]/10 transition-all"
            >
              Browse Items
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[#9d4edd]/20 py-16 px-4">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9d4edd] to-transparent opacity-50" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {[
              {
                title: 'About',
                items: ['Platform', 'Community', 'Privacy Policy'],
              },
              {
                title: 'Product',
                items: ['Features', 'How It Works', 'Pricing'],
              },
              {
                title: 'Connect',
                items: ['Contact', 'Support', 'Feedback'],
              },
            ].map((section, i) => (
              <div key={i}>
                <h4 className="text-white font-bold mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-[#e4c1f9] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[#9d4edd]/20 pt-8 text-center text-gray-500">
            <p>&copy; 2026 WhereIsMyStuff. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
