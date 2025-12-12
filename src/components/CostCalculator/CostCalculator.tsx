import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { calculateMovingCost, formatPrice } from '@/utils';

const CostCalculator: React.FC = () => {
  const [distance, setDistance] = useState(500);
  const [propertySize, setPropertySize] = useState<'1bhk' | '2bhk' | '3bhk' | '4bhk'>('2bhk');
  const [packingService, setPackingService] = useState(true);
  const [insurance, setInsurance] = useState(true);
  const [storage, setStorage] = useState(false);
  const [calculation, setCalculation] = useState({
    diyCost: 0,
    professionalCost: 0,
    savings: 0
  });

  useEffect(() => {
    const result = calculateMovingCost({
      distance,
      propertySize,
      packingService,
      insurance,
      storage
    });
    setCalculation(result);
  }, [distance, propertySize, packingService, insurance, storage]);

  return (
    <section id="cost-calculator" className="section bg-secondary-50">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Save Money on Your Move
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            See how much you can save by choosing professional movers over DIY.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Controls */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-xl font-semibold text-secondary-900">Calculate Your Savings</h3>
            </div>
            <div className="card-content space-y-6">
              {/* Distance Slider */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Distance: {distance} km
                </label>
                <input
                  type="range"
                  min="10"
                  max="2000"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer slider"
                  aria-label="Moving distance in kilometers"
                />
                <div className="flex justify-between text-xs text-secondary-500 mt-1">
                  <span>10km</span>
                  <span>500km</span>
                  <span>2000km</span>
                </div>
              </div>

              {/* Property Size */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-3">
                  Property Size
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['1bhk', '2bhk', '3bhk', '4bhk'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setPropertySize(size as any)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        propertySize === size
                          ? 'bg-primary-600 text-white'
                          : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                      }`}
                      aria-label={`Select ${size.toUpperCase()} property`}
                    >
                      {size.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Services */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-3">
                  Additional Services
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={packingService}
                      onChange={(e) => setPackingService(e.target.checked)}
                      className="w-4 h-4 text-primary-600 bg-secondary-100 border-secondary-300 rounded focus:ring-primary-500"
                      aria-label="Include packing service"
                    />
                    <span className="ml-2 text-sm text-secondary-700">Packing Service</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={insurance}
                      onChange={(e) => setInsurance(e.target.checked)}
                      className="w-4 h-4 text-primary-600 bg-secondary-100 border-secondary-300 rounded focus:ring-primary-500"
                      aria-label="Include insurance coverage"
                    />
                    <span className="ml-2 text-sm text-secondary-700">Insurance Coverage</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={storage}
                      onChange={(e) => setStorage(e.target.checked)}
                      className="w-4 h-4 text-primary-600 bg-secondary-100 border-secondary-300 rounded focus:ring-primary-500"
                      aria-label="Include storage service"
                    />
                    <span className="ml-2 text-sm text-secondary-700">Storage Service</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Cost Comparison */}
          <div className="space-y-6">
            {/* DIY Moving */}
            <motion.div 
              className="card border-2 border-red-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="card-header bg-red-50">
                <h3 className="text-xl font-semibold text-red-700">DIY Moving</h3>
                <p className="text-sm text-red-600">Truck rental, fuel, packing, time</p>
              </div>
              <div className="card-content">
                <div className="text-3xl font-bold text-red-700 mb-2">
                  {formatPrice(calculation.diyCost)}
                </div>
              </div>
            </motion.div>

            {/* Professional Movers */}
            <motion.div 
              className="card border-2 border-green-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="card-header bg-green-50">
                <h3 className="text-xl font-semibold text-green-700">Professional Movers</h3>
                <p className="text-sm text-green-600">All inclusive with KonnectPackers</p>
              </div>
              <div className="card-content">
                <div className="text-3xl font-bold text-green-700 mb-2">
                  {formatPrice(calculation.professionalCost)}
                </div>
              </div>
            </motion.div>

            {/* Savings */}
            <motion.div 
              className="card border-2 border-primary-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="card-header bg-primary-50">
                <h3 className="text-xl font-semibold text-primary-700">Your Savings</h3>
                <p className="text-sm text-primary-600">Time, effort & money saved</p>
              </div>
              <div className="card-content">
                <div className="text-3xl font-bold text-primary-700 mb-2">
                  {formatPrice(calculation.savings)}
                </div>
              </div>
            </motion.div>

            {/* Why Professionals Save Money */}
            <motion.div 
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Why Professionals Save You Money:</h3>
              </div>
              <div className="card-content">
                <ul className="space-y-2 text-sm text-secondary-700">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    No truck rental deposits
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    No fuel costs or tolls
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Professional packing materials included
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Insurance coverage
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    No damage to belongings
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Save 20-40 hours of your time
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostCalculator;