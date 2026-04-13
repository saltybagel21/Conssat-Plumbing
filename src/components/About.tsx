import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  const features = [
    "Quality & professional services",
    "Affordable, transparent pricing",
    "Fully trained & certified plumbers",
    "Residential & commercial expertise",
    "Fast response times",
    "Clean & tidy workmanship"
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvmrWMrgYV4gAMX_3buYgZ2e93RfULVy6pbA&s" 
                alt="Plumbing tools and equipment" 
                className="rounded-2xl w-full h-64 object-cover shadow-lg"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRjgnnzKgBH-67IhDnIXsnhcRFpazmcuveNA&s" 
                alt="Professional plumbing work" 
                className="rounded-2xl w-full h-64 object-cover shadow-lg mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-2xl border-4 border-slate-50 text-center w-40 h-40 flex flex-col justify-center items-center">
              <span className="text-4xl font-black text-blue-600">Est.</span>
              <span className="text-xl font-bold text-slate-800">2009</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">About Connsat Plumbing Solutions</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Dedicated to Quality Plumbing & Gas Installation.
            </h3>
            
            <div className="space-y-4 text-lg text-slate-600 mb-8">
              <p>
                Connsat Plumbing Solutions is dedicated to providing quality and professional plumbing and gas services to homeowners, local businesses, and general contractors at affordable prices.
              </p>
              <p>
                We strive to be a full-service plumbing and gas company you can rely on. Whether it's blocked drains, new site plumbing, gas hob installation, or emergency repairs, our team is equipped and ready to deliver exceptional results with no hidden costs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-600 shrink-0 mt-0.5" size={20} />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <a 
              href="#contact" 
              className="inline-block bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 transition-colors"
            >
              Learn More About Us
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
