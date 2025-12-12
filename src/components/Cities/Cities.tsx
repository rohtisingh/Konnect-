import React from 'react';
import { motion } from 'framer-motion';
import { cities } from '@/data/cities';
import { scrollToSection } from '@/utils';

const Cities: React.FC = () => {
  return (
    <section id="cities" className="section bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Explore Our Service Cities
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Discover moving services in major Indian cities with local expertise and nationwide coverage.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city, index) => (
            <motion.div
              key={city.id}
              className="card hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-content text-center">
                <div className="text-4xl mb-4">🏙️</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {city.name}
                </h3>
                <p className="text-secondary-600 mb-2">
                  {city.partners}+ Verified Partners
                </p>
                <p className="text-lg font-bold text-primary-600 mb-4">
                  {city.startingPrice}
                </p>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="btn-outline w-full"
                  aria-label={`Get quote for ${city.name}`}
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-secondary-600 mb-4">
            Also serving: Pune, Chennai, Hyderabad, Kolkata, and 10+ more cities
          </p>
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
            aria-label="View all cities"
          >
            View All Cities
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Cities;