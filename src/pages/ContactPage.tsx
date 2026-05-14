import SEO from '../components/ui/SEO';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pb-20">
      <SEO title="Contact Us" description="Reach out to the CalcNova support team for calculator suggestions or reporting issues." />
      
      <div className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-black mb-4 gap-4 flex items-center justify-center">
            How can we help?
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a suggestion for a new calculator? Found a mathematical anomaly? Our support team is ready to assist you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="card shadow-xl p-0 overflow-hidden lg:col-span-2">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-8">Send us a message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Your Name</label>
                    <input type="text" placeholder="John Doe" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Subject</label>
                  <select className="input-field appearance-none bg-no-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'currentColor\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundPosition: 'right 1rem center', backgroundSize: '1.5em' }}>
                    <option>Bug Report</option>
                    <option>Calculator Suggestion</option>
                    <option>General Inquiry</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Message</label>
                  <textarea rows={6} placeholder="Describe your request in detail..." className="input-field h-auto py-4"></textarea>
                </div>
                <button type="submit" className="btn-primary w-full h-14 text-lg">
                  Send Message <Send size={20} />
                </button>
              </form>
            </div>
            <div className="bg-slate-50 p-6 text-center border-t border-slate-100 flex items-center justify-center gap-2 text-slate-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Support team typically responds within 24 hours.
            </div>
          </div>

          <div className="space-y-8">
            <div className="card p-8 space-y-8">
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Support Channels</h3>
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-slate-100 text-[var(--color-primary)] rounded-xl">
                  <Mail />
                </div>
                <div>
                  <h4 className="font-bold">Email Support</h4>
                  <p className="text-slate-500 text-sm">support@calcnova.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-slate-100 text-[var(--color-primary)] rounded-xl">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="text-slate-500 text-sm">+1 (800) CALC-NOWA</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-slate-100 text-[var(--color-primary)] rounded-xl">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold">Headquarters</h4>
                  <p className="text-slate-500 text-sm">123 Precision Way,<br/>Silicon Valley, CA 94000</p>
                </div>
              </div>
            </div>

            <div className="card bg-[var(--color-accent)] text-white border-none p-8">
              <h3 className="text-xl font-bold mb-4">Request a tool?</h3>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">
                If you have a specialized requirement that isn't met by our current library of 500+ tools, let us know! We often build custom tools for our community.
              </p>
              <button className="w-full bg-white text-[var(--color-accent)] py-3 rounded-lg font-bold hover:bg-white/90 transition-all">Submit Feedback</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
