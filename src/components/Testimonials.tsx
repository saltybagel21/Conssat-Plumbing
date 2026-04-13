import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Homeowner",
      content: "Connsat Plumbing Solutions saved the day when our geyser burst in the middle of the night. They arrived quickly, were incredibly professional, and had everything fixed by morning. Highly recommended!",
      rating: 5
    },
    {
      name: "David M.",
      role: "Business Owner",
      content: "We use Connsat for all our commercial property maintenance. They are reliable, their pricing is transparent, and the quality of work is always top-notch. A trustworthy partner.",
      rating: 5
    },
    {
      name: "Michelle T.",
      role: "Resident",
      content: "Very impressed with the service. The plumber was polite, explained exactly what the problem was with our blocked drain, and fixed it without leaving a mess. Great value for money.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              What Our Clients Say
            </h3>
            <p className="text-lg text-slate-600">
              Don't just take our word for it. Read what our satisfied customers have to say about our plumbing services.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 rounded-2xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 text-blue-100" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-400 fill-amber-400" size={20} />
                ))}
              </div>
              
              <p className="text-slate-700 italic mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              
              <div>
                <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
