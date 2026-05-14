import SEO from '../components/ui/SEO';
import { Target, Users, ShieldCheck, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="pb-20">
      <SEO title="About Us" description="Learn about the mission, standards, and team behind CalcNova—the global leader in precision calculators." />
      
      <div className="bg-slate-900 py-32 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl lg:text-7xl font-black mb-6">Our Mission is <span className="text-[var(--color-accent)]">Precision.</span></h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              CalcNova was built to democratize high-accuracy calculation tools. We believe that professional-grade logic shouldn't be hidden behind paywalls or complex software.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(255,107,44,0.15),transparent_70%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h2 className="text-4xl font-black mb-8 leading-tight">Calculations You Can <br/>Trust Every Time</h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Founded in 2024, CalcNova started as a project to replace the cluttered, ad-heavy, and often inaccurate calculator sites that dominated the web. We wanted to build something different—a platform that prioritizes user experience, speed, and mathematical integrity.
              </p>
              <p>
                Today, CalcNova serves millions of calculations every week. From high-school students mastering algebra to finance professionals modeling interest rates, our users rely on us for clarity and speed.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 font-bold">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="text-4xl text-[var(--color-accent)] mb-2">500+</div>
              <div className="text-slate-400 uppercase text-xs tracking-widest">Precision Tools</div>
            </div>
            <div className="bg-[var(--color-primary)] p-8 rounded-3xl text-white shadow-xl shadow-blue-900/20">
              <div className="text-4xl mb-2">10M+</div>
              <div className="text-white/50 uppercase text-xs tracking-widest">Monthly Users</div>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <div className="text-4xl text-slate-800 mb-2">100%</div>
              <div className="text-slate-400 uppercase text-xs tracking-widest">Free Access</div>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="text-4xl text-emerald-500 mb-2">0</div>
              <div className="text-slate-400 uppercase text-xs tracking-widest">User Tracking</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Target, title: 'Accuracy First', text: 'All algorithms are verified against official standards like WHO, GAAP, and peer-reviewed math books.' },
            { icon: Users, title: 'User Focused', text: 'Clean, intuitive interfaces designed for speed and accessibility across all devices.' },
            { icon: ShieldCheck, title: 'Privacy First', text: 'We never require an account and we never store your personal calculation data.' },
            { icon: Rocket, title: 'Always Evolving', text: 'We add new, highly-requested tools every single week to our growing library.' }
          ].map((feature, idx) => (
            <div key={idx} className="card border-none bg-slate-50 p-8">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[var(--color-primary)] mb-6">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial closing */}
      <section className="bg-slate-50 py-24 border-y">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-8 uppercase tracking-tighter">Our Methodology</h2>
          <p className="text-xl text-slate-600 leading-relaxed italic">
            "We don't just provide numbers; we provide context. Every calculator on CalcNova is paired with educational content that explains the underlying logic, ensuring our users walk away with more than just an answer—they walk away with understanding."
          </p>
        </div>
      </section>
    </div>
  );
}
