import React from "react";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
}

interface Stat {
  number: string;
  label: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'TechCorp',
      image: '👩‍💼',
      quote: 'ApsaraAI transformed our entire marketing strategy. We saw a 300% increase in qualified leads within the first quarter.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'CEO',
      company: 'GrowthLab',
      image: '👨‍💻',
      quote: 'The AI-powered insights helped us optimize our campaigns like never before. ROI improved by 250% in just 6 months.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Growth',
      company: 'ScaleUp',
      image: '👩‍🚀',
      quote: 'Incredible platform! The automation features saved us 20+ hours per week while improving our conversion rates.',
      rating: 5
    }
  ];

  const stats: Stat[] = [
    { number: '10,000+', label: 'Happy Customers' },
    { number: '250%', label: 'Average ROI Increase' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '24/7', label: 'Expert Support' }
  ];

  return (
    <motion.section
      id="testimonials"
      className="section-padding bg-transparent"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-display heading-display mb-4">
            Trusted by
            <span className="gradient-text block">Industry Leaders</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Join thousands of successful businesses that have transformed their marketing 
            with our AI-powered platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="card hover:border-violet-400/45 transition-colors aksha-will-change"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-slate-300 mb-6">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center">
                <div className="text-3xl mr-4">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-slate-100">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div whileHover={{ scale: 1.01, y: -3 }} className="aksha-glass-dark rounded-lg p-8 text-slate-100">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className=""
              >
                <div className="text-3xl lg:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm lg:text-base text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
