import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { scrollToSection } from '@/utils';

const Hero: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>('');
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  const services = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'office', label: 'Office', icon: '🏢' },
    { id: 'car', label: 'Car', icon: '🚗' },
    { id: 'bike', label: 'Bike', icon: '🏍️' }
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    setShowQuoteForm(true);
  };

  const handleGetQuote = () => {
    if (selectedService) {
      // In a real app, this would navigate to a detailed quote form
      alert(`Getting quote for ${selectedService} moving service. In a real app, this would open a detailed form.`);
    }
  };

  return (
    <section id="hero" className="section bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Trusted Moving
              <span className="text-primary-600 block">Partners</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg text-secondary-700 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Get free instant quotes from verified packers and movers. 
              Save up to 40% on your relocation with our trusted network.
            </motion.p>

            {/* Stats */}
            <motion.div 
              className="flex flex-wrap justify-center lg:justify-start gap-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">4.9/5</div>
                <div className="text-sm text-secondary-600">★★★★★</div>
                <div className="text-xs text-secondary-500">(2,500+ reviews)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">50K+</div>
                <div className="text-sm text-secondary-600">Successful Moves</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">15+</div>
                <div className="text-sm text-secondary-600">Cities Covered</div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button 
                onClick={() => scrollToSection('services')}
                className="btn-primary text-lg px-8 py-4"
                aria-label="Get free quote now"
              >
                Get Free Quote Now
              </button>
            </motion.div>
          </div>

          {/* Right Content - Instant Quote Form */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-secondary-900 mb-6 text-center">
              Instant Moving Quote
            </h3>
            <p className="text-sm text-secondary-600 mb-6 text-center">
              Get your personalized moving cost in 60 seconds
            </p>

            {/* Step Indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-2">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step === 1 ? 'bg-primary-600 text-white' : 'bg-secondary-200 text-secondary-600'
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Service Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-secondary-700 mb-3">
                What are you moving?
              </label>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-center ${
                      selectedService === service.id
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-secondary-200 hover:border-primary-300'
                    }`}
                    aria-label={`Select ${service.label} moving service`}
                  >
                    <div className="text-2xl mb-2">{service.icon}</div>
                    <div className="text-sm font-medium">{service.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleGetQuote}
              disabled={!selectedService}
              className={`w-full btn-primary ${
                !selectedService ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              aria-label="Next step in quote process"
            >
              Next →
            </button>

            {/* Moving Assistant */}
            <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs">
                  🤖
                </div>
                <span className="text-sm font-medium text-secondary-700">Moving Assistant</span>
              </div>
              <p className="text-xs text-secondary-600">
                Hello! I'm your moving assistant. Ask me anything about your move.
              </p>
              <div className="flex gap-2 mt-3">
                <button className="text-xs bg-white px-3 py-1 rounded border border-secondary-200 hover:bg-secondary-50">
                  Home Moving
                </button>
                <button className="text-xs bg-white px-3 py-1 rounded border border-secondary-200 hover:bg-secondary-50">
                  Office Relocation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;