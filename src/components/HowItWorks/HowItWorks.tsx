import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Share Requirements',
      description: 'Tell us where and when you want to shift. Share your moving details in 60 seconds.',
      icon: '📝'
    },
    {
      number: '2',
      title: 'Get Free Quotes',
      description: 'Receive 3-4 different quotes instantly and compare to choose the best option.',
      icon: '💰'
    },
    {
      number: '3',
      title: 'Schedule & Confirm',
      description: 'Pick your preferred slot and confirm with the best deal for your shifting needs.',
      icon: '📅'
    },
    {
      number: '4',
      title: 'Move Happily',
      description: 'Our verified partners make your shifting easy and stress-free with professional service.',
      icon: '😊'
    }
  ];

  return (
    <section id="how-it-works" className="section bg-secondary-50">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Get your moving quotes in 4 simple steps. We've made relocation planning effortless and transparent.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-6">
                {/* Number Circle */}
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-secondary-300 transform -translate-x-1/2"></div>
                )}
              </div>
              
              <div className="text-3xl mb-4">{step.icon}</div>
              
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                {step.title}
              </h3>
              
              <p className="text-secondary-700 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-secondary-600 mb-4">
            Ready to get started? It's free and takes less than 60 seconds!
          </p>
          <button 
            onClick={() => document.getElementById('hero')?.scrollIntoView()}
            className="btn-primary text-lg px-8 py-4"
            aria-label="Get started with moving quote"
          >
            Get Started Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;