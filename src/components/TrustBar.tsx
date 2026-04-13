import { motion } from 'motion/react';

export function TrustBar() {
  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '24/7', label: 'Emergency Service' },
    { value: '100%', label: 'Satisfaction Guarantee' },
    { value: '5★', label: 'Customer Ratings' },
  ];

  return (
    <section className="bg-blue-600 py-10 relative z-20 -mt-8 mx-4 sm:mx-6 lg:mx-8 rounded-2xl shadow-xl overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-blue-500/50">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`text-center ${index % 2 === 0 ? 'pl-0' : 'pl-4'} md:pl-0`}
            >
              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-blue-100 text-sm md:text-base font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
