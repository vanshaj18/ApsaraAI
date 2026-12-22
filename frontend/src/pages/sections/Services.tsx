import React from "react";
import { motion } from "framer-motion";

interface Service {
  title: string;
  description: string;
  features: string[];
  price: string;
  popular: boolean;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Content Marketing',
      description: 'AI-generated content that resonates with your audience and drives engagement across all platforms.',
      features: ['Blog Posts & Articles', 'Social Media Content', 'Email Campaigns', 'Video Scripts'],
      price: 'Starting at $299/mo',
      popular: false
    },
    {
      title: 'Performance Analytics',
      description: 'Deep insights and predictive analytics to optimize your marketing ROI and campaign performance.',
      features: ['Real-time Reporting', 'Predictive Analytics', 'A/B Testing', 'Custom Dashboards'],
      price: 'Starting at $499/mo',
      popular: true
    },
    {
      title: 'Marketing Automation',
      description: 'Complete automation suite that nurtures leads and converts prospects into loyal customers.',
      features: ['Lead Scoring', 'Email Automation', 'Customer Journey Mapping', 'CRM Integration'],
      price: 'Starting at $799/mo',
      popular: false
    }
  ];

  return (
    <motion.section
      id="services"
      className="section-padding bg-transparent"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-section text-section mb-4">
            Choose Your
            <span className="gradient-text block">Marketing Solution</span>
          </h2>
          <p className="text-body text-brand-neutral max-w-3xl mx-auto">
            Flexible plans designed to scale with your business. From startups to enterprise, 
            we have the perfect solution for your marketing needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={`relative card ${service.popular ? 'ring-2 ring-brand-primary scale-105 border-line' : ''} animate-fade-in-up`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-brand-primary text-ink px-4 py-1 rounded-full text-sm font-medium border border-line">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-section font-semibold text-ink mb-2">
                  {service.title}
                </h3>
                <p className="text-brand-neutral mb-4">
                  {service.description}
                </p>
                <div className="text-3xl font-semibold gradient-text">
                  {service.price}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-ink mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-brand-neutral">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full ${service.popular ? 'btn-primary' : 'btn-outline'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div whileHover={{ scale: 1.01, y: -5 }} className="text-center mt-16 p-8 card rounded-2xl">
          <h3 className="text-section text-section mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-brand-neutral mb-6">
            Our enterprise team can create a tailored marketing solution that fits your unique business requirements.
          </p>
          <button className="btn-secondary">
            Contact Sales Team
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;
