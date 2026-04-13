import { motion } from 'motion/react';
import { ArrowRight, PhoneCall, ShieldCheck, Clock, Wrench } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              24/7 Emergency Plumbing & Gas Services
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              Connsat Plumbing <span className="text-blue-600">& Gas Installation</span> You Can Trust.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              From blocked drains and new site plumbing to gas hob installation and solar/geyser repairs. We provide fast, reliable, and affordable plumbing and gas services for homes and businesses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+27616475984" 
                className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:-translate-y-0.5"
              >
                <PhoneCall size={20} />
                Call 061 647 5984
              </a>
              <a 
                href="#contact" 
                className="inline-flex justify-center items-center gap-2 bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                Get a Free Quote
                <ArrowRight size={20} />
              </a>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-500" size={20} />
                Guaranteed Work
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-blue-500" size={20} />
                Fast Response
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="text-amber-500" size={20} />
                Expert Plumbers
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-auto lg:h-[600px] w-full max-w-lg mx-auto">
              <img 
                src="https://savvyplumbing.co.za/wp-content/uploads/2019/07/plumbing-installations-repairs-800x533.jpg" 
                alt="Professional plumbing installations and repairs" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-xl p-4 shadow-xl flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">No Hidden Costs</p>
                  <p className="text-sm text-slate-600">Transparent, upfront pricing.</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
