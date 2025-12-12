import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { partners } from '@/data/partners';
import { formatPrice, formatRating } from '@/utils';
import RatingStars from '@/components/Common/RatingStars';

const ComparePartners: React.FC = () => {
  const [selectedService, setSelectedService] = useState('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price'>('rating');

  const filteredPartners = partners
    .filter(partner => selectedService === 'all' || true) // In real app, filter by service type
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.price - b.price;
      return 0;
    });

  const services = [
    { id: 'all', label: 'All Services' },
    { id: 'home', label: 'Home Moving' },
    { id: 'vehicle', label: 'Vehicle Transport' },
    { id: 'office', label: 'Office Relocation' }
  ];

  return (
    <section id="compare" className="section bg-secondary-50">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Compare & Choose
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Compare verified moving companies and choose the best deal for your budget and requirements.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <div className="flex gap-2">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedService === service.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-secondary-700 hover:bg-secondary-100'
                }`}
                aria-label={`Filter by ${service.label}`}
              >
                {service.label}
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'rating' | 'price')}
            className="px-4 py-2 rounded-md border border-secondary-300 bg-white text-secondary-700 text-sm"
            aria-label="Sort partners by"
          >
            <option value="rating">Sort by Rating</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPartners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className="card hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-content">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-secondary-900">
                    {partner.name}
                  </h3>
                  <div className="text-right">
                    <RatingStars rating={partner.rating} size="sm" />
                    <p className="text-xs text-secondary-500">
                      ({partner.reviewCount} reviews)
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-2xl font-bold text-primary-600 mb-1">
                    {formatPrice(partner.price)}
                  </div>
                  <p className="text-sm text-secondary-600">
                    {partner.estimatedCost}
                  </p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-secondary-700 mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {partner.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 btn-primary text-sm">
                    Get Quote
                  </button>
                  <button className="flex-1 btn-outline text-sm">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparePartners;