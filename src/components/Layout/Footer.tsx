import React from 'react';
import { motion } from 'framer-motion';
import { scrollToSection, getCurrentYear } from '@/utils';

const Footer: React.FC = () => {
  const currentYear = getCurrentYear();

  const services = [
    { label: 'Home Shifting', href: '#services' },
    { label: 'Office Relocation', href: '#services' },
    { label: 'Car Transport', href: '#services' },
    { label: 'Bike Transport', href: '#services' },
    { label: 'Packing Services', href: '#services' }
  ];

  const support = [
    { label: 'Contact Us', href: '#contact' },
    { label: 'About Us', href: '#about' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' }
  ];

  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    }
  };

  return (
    <footer className="bg-secondary-900 text-white" role="contentinfo">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-primary-400 mb-4">
                KonnectPackers
              </h3>
              <p className="text-secondary-300 mb-6 max-w-md">
                India's most trusted platform for connecting with verified packers and movers. 
                Making relocation simple, affordable, and stress-free.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-primary-400">📞</span>
                  <a href="tel:+918750788346" className="text-secondary-300 hover:text-white transition-colors">
                    +91 87507 88346
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary-400">📧</span>
                  <a href="mailto:info@konnectpackers.com" className="text-secondary-300 hover:text-white transition-colors">
                    info@konnectpackers.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary-400">📍</span>
                  <span className="text-secondary-300">
                    Pocket 5, Rohini Sector-22, New Delhi, 110085
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <a href="#" className="text-secondary-400 hover:text-white transition-colors" aria-label="Facebook">
                  📘
                </a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors" aria-label="Twitter">
                  🐦
                </a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors" aria-label="Instagram">
                  📷
                </a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors" aria-label="LinkedIn">
                  💼
                </a>
              </div>
            </motion.div>
          </div>

          {/* Services */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={service.href}
                      onClick={(e) => handleLinkClick(service.href, e)}
                      className="text-secondary-300 hover:text-white transition-colors"
                    >
                      {service.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Support */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2">
                {support.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(item.href, e)}
                      className="text-secondary-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="border-t border-secondary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-secondary-400 text-sm mb-4 md:mb-0">
            © {currentYear} KonnectPackers. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-secondary-400">
              <span>⭐</span>
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-400">
              <span>🏆</span>
              <span>50K+ Moves</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-400">
              <span>🌟</span>
              <span>Verified Partners</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;