import { motion } from 'motion/react';
import { Droplets, Wrench, ThermometerSun, Bath, AlertTriangle, Home, Flame } from 'lucide-react';

export function Services() {
  const services = [
    {
      title: 'Blocked Drain Plumbing',
      description: 'Fast and effective clearing of blocked drains using professional equipment to restore proper flow and prevent backups.',
      icon: Droplets,
    },
    {
      title: 'New Sites Plumbing',
      description: 'Complete plumbing installation for new construction projects, from residential homes to commercial developments.',
      icon: Home,
    },
    {
      title: 'Gas Hob Installation',
      description: 'Professional and safe installation of gas hobs and cooking appliances, ensuring proper gas connections and compliance.',
      icon: Flame,
    },
    {
      title: 'Solar & Gas Geyser Installation',
      description: 'Expert installation and repair of both solar and gas geysers for efficient hot water solutions.',
      icon: ThermometerSun,
    },
    {
      title: 'Emergency Plumbing',
      description: '24/7 rapid response for burst pipes, severe leaks, and other urgent plumbing disasters.',
      icon: AlertTriangle,
    },
    {
      title: 'General Plumbing Services',
      description: 'Comprehensive plumbing maintenance, repairs, and installations for all your plumbing needs.',
      icon: Wrench,
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Comprehensive Plumbing Solutions
            </h3>
            <p className="text-lg text-slate-600">
              We handle everything from minor repairs to major installations for both residential and commercial properties.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <Icon className="text-blue-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#contact" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                  Request Service <span className="ml-2">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#contact" 
            className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
          >
            Get a Free Quote for Your Project
          </a>
        </div>

      </div>
    </section>
  );
}
