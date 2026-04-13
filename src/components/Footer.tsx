import { Droplet, Facebook, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="bg-white border-2 border-blue-600 p-1 rounded-lg">
                <img 
                  src="https://scontent-cpt1-1.xx.fbcdn.net/v/t39.30808-1/518289196_758385060034301_665478409668905383_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=107&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=0Z-apZGaIdwQ7kNvwEE1vuQ&_nc_oc=AdrdI3fQxh_A3vtrQmFZJiVBfzGUR_sBhbGvd4zk5JJvX_cpu5_ovnY5IYhjA999EhA&_nc_zt=24&_nc_ht=scontent-cpt1-1.xx&_nc_gid=doUFkDLzmuFbsB_Qc7cRtA&_nc_ss=7a389&oh=00_Af1p2s1ChVsjB9iQhS8WHzOs3dQRMWTFgnGUXsorbEp_dg&oe=69E269A2" 
                  alt="Connsat Plumbing & Gas Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none text-white">Connsat Plumbing</span>
                <span className="text-sm font-semibold text-blue-500 leading-none mt-1">Solutions & Gas</span>
              </div>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing quality and professional plumbing and gas services to homeowners, local businesses, and general contractors at affordable prices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#testimonials" className="hover:text-blue-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Blocked Drain Plumbing</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">New Sites Plumbing</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Gas Hob Installation</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Solar & Gas Geyser</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Emergency Plumbing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">A:</span>
                <span className="text-sm">15 Rueben Kaye Street, Parow, South Africa</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">P:</span>
                <span className="text-sm">
                  <a href="tel:+27616475984" className="hover:text-blue-400">+27 61 647 5984</a><br />
                  <span className="text-green-400 text-xs">Available 24/7</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 font-bold">E:</span>
                <span className="text-sm">
                  <a href="mailto:connsatplumbing@gmail.com" className="hover:text-blue-400">connsatplumbing@gmail.com</a>
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Connsat Plumbing Solutions & Gas Installation. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Designed for high conversion.
          </p>
        </div>
      </div>
    </footer>
  );
}
