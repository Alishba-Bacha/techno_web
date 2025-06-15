"use client"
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

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % teamPhotos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
          >
            <Image
              src={src}
              alt={`Team Photo ${index + 1}`}
              fill
              priority
              quality={100}
              className="object-cover"
              onError={(e) => {
                console.error(`Error loading image: ${src}`);
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center px-6"
        >
        
          <p className="text-lg sm:text-xl md:text-4xl text-white mb-8">
            Advancing the Future Through Engineering Excellence
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#expertise"
              className="px-8 py-3 rounded-md bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
            >
              View Our Work
            </a>
            <a
              href="#team"
              className="px-8 py-3 rounded-md bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/20"
            >
              Meet The Team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}