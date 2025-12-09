import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <a href="#/" className="inline-flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
        </a>
        
        <header className="mb-12 border-b border-slate-800 pb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">Terms of Service</h1>
            <p className="text-slate-400">Last updated: 2025</p>
        </header>

        <main className="space-y-12">
            <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-slate-400 leading-relaxed">
                    By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Intellectual Property</h2>
                <div className="space-y-4 text-slate-400 leading-relaxed">
                    <p>The content, organization, graphics, design, compilation, magnetic translation, digital conversion and other matters related to the Site are protected under applicable copyrights, trademarks and other proprietary (including but not limited to intellectual property) rights.</p>
                    <p>The copying, redistribution, use or publication by you of any such matters or any part of the Site is strictly prohibited without explicit written permission from Asghar Ali.</p>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Disclaimer</h2>
                <p className="text-slate-400 leading-relaxed">
                    The materials on this website are provided on an 'as is' basis. Asghar Ali makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Limitations</h2>
                <p className="text-slate-400 leading-relaxed">
                    In no event shall Asghar Ali or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website, even if Asghar Ali has been notified orally or in writing of the possibility of such damage.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Governing Law</h2>
                <p className="text-slate-400 leading-relaxed">
                    Any claim relating to this website shall be governed by the laws of the United Arab Emirates without regard to its conflict of law provisions.
                </p>
            </section>
        </main>
      </div>
    </div>
  );
};

export default Terms;