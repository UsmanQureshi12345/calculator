import SEO from '../components/ui/SEO';
import { AlertTriangle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="pb-20">
      <SEO title="Terms of Use" description="Terms and conditions for using CalcNova precision tools." />
      
      <div className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-black mb-4">Terms of Use</h1>
          <p className="text-slate-400">Effective Date: May 9, 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 prose prose-slate">
        <div className="bg-amber-50 border border-amber-200 p-8 rounded-3xl mb-12 flex gap-6 items-start">
          <AlertTriangle className="text-amber-500 shrink-0" size={32} />
          <div>
            <h3 className="text-amber-900 !mt-0">Important Disclaimer</h3>
            <p className="text-amber-800 mb-0">CalcNova tools are for informational and educational purposes only. They do not constitute financial, medical, or legal advice. Always verify important results with a qualified professional.</p>
          </div>
        </div>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using CalcNova ("the Website"), you agree to be bound by these Terms of Use and all applicable laws and regulations.</p>

        <h2>2. Use License</h2>
        <p>Permission is granted to use the calculators and tools on CalcNova for personal, non-commercial, or educational use. You may not:</p>
        <ul>
          <li>Scrape our data for use in other commercial products.</li>
          <li>Replicate our proprietary code or design for duplicate services.</li>
          <li>Use the tools for any illegal or deceptive activities.</li>
        </ul>

        <h2>3. Accuracy of Materials</h2>
        <p>While we strive for 100% mathematical accuracy using verified formulas (e.g., WHO standards, GAAP rules), the materials appearing on CalcNova could include technical, typographical, or photographic errors. CalcNova does not warrant that any of the materials on its website are accurate, complete, or current.</p>

        <h2>4. Limitation of Liability</h2>
        <p>In no event shall CalcNova or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the tools on CalcNova.</p>

        <h2>5. Modifications</h2>
        <p>CalcNova may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.</p>
      </div>
    </div>
  );
}
