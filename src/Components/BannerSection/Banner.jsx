import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaSearch, FaTasks, FaUserFriends, FaRocket, FaLightbulb, FaChartLine } from 'react-icons/fa';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Connect with Top Talent",
      subtitle: "Find skilled freelancers for your projects",
      cta: "Browse Freelancers",
      bg: "bg-gradient-to-r from-teal-600 to-teal-800",
      icon: <FaUserFriends className="text-6xl text-white opacity-90" />
    },
    {
      title: "Get Your Projects Done",
      subtitle: "Post tasks and receive competitive bids",
      cta: "Post a Task",
      bg: "bg-gradient-to-r from-teal-500 to-cyan-600",
      icon: <FaTasks className="text-6xl text-white opacity-90" />
    },
    {
      title: "Grow Your Freelance Career",
      subtitle: "Build your portfolio and earn on your terms",
      cta: "Join as Freelancer",
      bg: "bg-gradient-to-r from-cyan-500 to-teal-600",
      icon: <FaRocket className="text-6xl text-white opacity-90" />
    }
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden  shadow-xl">
      {/* Slides */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className={`absolute inset-0 ${slide.bg} flex items-center md:px-10 px-20`}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: index === currentSlide ? 1 : 0,
            scale: index === currentSlide ? 1 : 1.05
          }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ 
                x: index === currentSlide ? 0 : -100,
                opacity: index === currentSlide ? 1 : 0
              }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-white"
            >
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-4"
                animate={{ 
                  y: index === currentSlide ? 0 : 20,
                  opacity: index === currentSlide ? 1 : 0
                }}
                transition={{ delay: 0.3 }}
              >
                {slide.title}
              </motion.h1>
              
              <motion.p 
                className="text-xl mb-8 max-w-lg"
                animate={{ 
                  y: index === currentSlide ? 0 : 20,
                  opacity: index === currentSlide ? 1 : 0
                }}
                transition={{ delay: 0.4 }}
              >
                {slide.subtitle}
              </motion.p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-lg bg-white text-teal-700 border-none hover:bg-gray-100"
                animate={{ 
                  y: index === currentSlide ? 0 : 20,
                  opacity: index === currentSlide ? 1 : 0
                }}
                transition={{ delay: 0.5 }}
              >
                {slide.cta}
              </motion.button>
            </motion.div>
            
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ 
                x: index === currentSlide ? 0 : 100,
                opacity: index === currentSlide ? 1 : 0
              }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative w-96 h-96">
                {/* Main icon */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {slide.icon}
                </motion.div>
                
                {/* Floating elements */}
                <motion.div 
                  className="absolute top-10 left-10 w-24 h-24 bg-white/20 rounded-full flex items-center justify-center"
                  animate={{ 
                    y: [0, -20, 0],
                    x: [0, 10, 0]
                  }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <FaSearch className="text-2xl text-white" />
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-10 right-10 w-20 h-20 bg-white/30 rounded-full flex items-center justify-center"
                  animate={{ 
                    y: [0, 20, 0],
                    x: [0, -15, 0]
                  }}
                  transition={{ 
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <FaLightbulb className="text-2xl text-white" />
                </motion.div>
                
                <motion.div 
                  className="absolute top-24 right-16 w-16 h-16 bg-white/25 rounded-full flex items-center justify-center"
                  animate={{ 
                    y: [0, 15, 0],
                    x: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3
                  }}
                >
                  <FaChartLine className="text-xl text-white" />
                </motion.div>
                
                {/* Abstract shapes */}
                <motion.div 
                  className="absolute top-32 left-32 w-32 h-32 border-4 border-white/30 rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ 
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div 
                  className="absolute bottom-24 right-24 w-40 h-40 border-4 border-white/20 rounded-full"
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div 
                  className="absolute top-16 right-32 w-24 h-24 rotate-45 border-2 border-white/25"
                  animate={{ 
                    rotate: [45, 90, 45],
                  }}
                  transition={{ 
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Navigation arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 btn btn-circle bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white border-none"
      >
        <FaChevronLeft />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 btn btn-circle bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white border-none"
      >
        <FaChevronRight />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;