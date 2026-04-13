import { motion } from 'motion/react';
import { PhoneCall } from 'lucide-react';

export function EmergencyCallout() {
  return (
    <section className="py-16 bg-blue-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Have a Plumbing Emergency?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl">
              We are available 24/7 for all urgent plumbing issues in Cape Town and surrounding areas. Don't let a leak cause major damage.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="shrink-0"
          >
            <a 
              href="tel:+27616475984" 
              className="inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-5 rounded-full font-bold text-xl hover:bg-slate-50 hover:scale-105 transition-all shadow-xl"
            >
              <div className="bg-blue-100 p-2 rounded-full">
                <PhoneCall size={24} className="text-blue-600" />
              </div>
              Call 061 647 5984
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
