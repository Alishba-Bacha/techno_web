import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat', 
});

const teamPhotos = [
  '/team-photos/5.jpg',
  '/team-photos/1.jpg',
  '/team-photos/7.jpg',
  '/team-photos/IMG_2329.jpg'
];

export default function Hero({ subtitle }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % teamPhotos.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);

  const isDarkBackground = true;

  return (
    <section 
      id='home'
      className={`${montserrat.variable} min-h-screen relative overflow-hidden`}
    >
      <div className="absolute inset-0 z-0">
        {teamPhotos.map((src, index) => (
          <motion.div
            key={src}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: index === currentImageIndex ? 1 : 0,
            }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
            style={{
              zIndex: 0,
            }}
          >
            <Image
              src={src}
              alt={`Team Photo ${index + 1}`}
              fill
              priority
              quality={100}
              className="object-cover"
              style={{
                objectFit: 'cover',
              }}
              onError={(e) => {
                console.error(`Error loading image: ${src}`);
                e.target.style.display = 'none';
              }}
            />
            
            <div className="absolute inset-0 bg-black/50"></div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-5 container mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16 min-h-screen flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-white/5 border border-white/25 backdrop-blur-sm">
            <span className="text-sm font-medium text-red-200">Innovation in Technology</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight leading-tight">
          </h1>
          
          <h2 className="text-xl sm:text-2xl md:text-3xl mb-3 font-medium leading-tight text-gray-100">
            Advancing the Future Through Engineering Excellence
          </h2>
          
          <p className="text-base sm:text-lg mb-6 leading-relaxed text-gray-200">
            {subtitle || "We push the boundaries of what's possible in robotics and technology. Our team combines precision engineering with cutting-edge artificial intelligence to solve tomorrow's challenges today."}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {[
              { value: "15+", label: "Competitions" },
              { value: "8", label: "Awards Won" },
              { value: "24/7", label: "Innovation" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="px-4 py-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-red-400/30"
              >
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white">{stat.value}</span>
                  <span className="text-xs uppercase tracking-wider mt-1 text-gray-300">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <a
              href="#projects"
              className="px-8 py-3 rounded-lg font-medium flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-red-500/30 hover:shadow-lg transition-all"
            >
              <span>View Our Work</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </a>
            
            <a
              href="#team"
              className="px-8 py-3 rounded-lg font-medium bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
            >
              Meet The Team
            </a>
          </motion.div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10">
        {teamPhotos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === currentImageIndex ? 'bg-red-400' : 'bg-white/30'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}