import { BarChart2 } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-surface/50 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <BarChart2 className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white">Ecom Scale Tech</span>
            </a>
            <p className="text-muted max-w-sm mb-6 leading-relaxed">
              Digital Consulting Agency specializing in Data Engineering, Media Buying and Business Process Automation.
            </p>
            <div className="text-muted">
              <p className="mb-2">
                <a href="mailto:contact@ecomscaletech.com" className="hover:text-white transition-colors">contact@ecomscaletech.com</a>
              </p>
              <p>+212 XXX XX XX XX</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Media Buying</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">E-commerce Operations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Data & Automation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Consulting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-muted">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center md:text-left text-muted text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 Ecom Scale Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
