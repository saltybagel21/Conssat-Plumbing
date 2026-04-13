import { motion } from 'motion/react';
import { Shield, Clock, ThumbsUp, Banknote } from 'lucide-react';

export function WhyChooseUs() {
  const benefits = [
    {
      title: 'No Hidden Costs',
      description: 'We believe in transparent pricing. You will know the cost before we start any work, ensuring peace of mind.',
      icon: Banknote,
    },
    {
      title: 'Guaranteed Workmanship',
      description: 'We stand by the quality of our work. Our repairs and installations are backed by our satisfaction guarantee.',
      icon: Shield,
    },
    {
      title: '24/7 Availability',
      description: 'Plumbing emergencies don\'t wait for business hours. Neither do we. We are ready to help day or night.',
      icon: Clock,
    },
    {
      title: 'Professional & Tidy',
      description: 'Our trained plumbers respect your property, arriving on time and cleaning up thoroughly after the job is done.',
      icon: ThumbsUp,
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              The Reliable Choice for Your Plumbing Needs.
            </h3>
            <p className="text-lg text-slate-300 mb-10">
              When you choose Connsat Plumbing Solutions, you're choosing a local team dedicated to excellence, honesty, and getting the job done right the first time.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex flex-col gap-3">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400">
                      <Icon size={24} />
                    </div>
                    <h4 className="text-xl font-bold">{benefit.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600 rounded-2xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://cranestraining.com/images/plumbing.jpg" 
              alt="Professional plumbing work" 
              className="relative rounded-2xl w-full h-[500px] object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
