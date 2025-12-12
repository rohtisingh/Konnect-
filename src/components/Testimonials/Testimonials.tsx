import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '@/data/testimonials';
import RatingStars from '@/components/Common/RatingStars';

const Testimonials: React.FC = () => {
  const mainTestimonials = testimonials.slice(0, 3);
  const additionalTestimonials = testimonials.slice(3);

  return (
    <section id="testimonials" className="section bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What Our Customers Say
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Thousands of satisfied customers trust KonnectPackers for their moving needs.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">4.9/5</div>
            <div className="text-secondary-600">Average Rating</div>
            <div className="flex justify-center mt-1">
              <RatingStars rating={4.9} size="sm" />
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">2,500+</div>
            <div className="text-secondary-600">Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
            <div className="text-secondary-600">Recommended</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">24hrs</div>
            <div className="text-secondary-600">Avg Response</div>
          </div>
        </motion.div>

        {/* Featured Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {mainTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="card hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-content">
                <div className="flex items-center mb-4">
                  <RatingStars rating={testimonial.rating} />
                </div>
                
                <blockquote className="text-secondary-700 mb-4 italic">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="border-t border-secondary-200 pt-4">
                  <div className="font-medium text-secondary-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-secondary-600">
                    {testimonial.location}
                  </div>
                  {testimonial.service && (
                    <div className="text-xs text-secondary-500 mt-1">
                      {testimonial.service}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {additionalTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="card bg-secondary-50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="card-content">
                <div className="flex items-center mb-2">
                  <RatingStars rating={testimonial.rating} size="sm" />
                </div>
                
                <blockquote className="text-sm text-secondary-700 mb-3">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="text-xs text-secondary-600">
                  <div className="font-medium">{testimonial.name}</div>
                  <div>{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;