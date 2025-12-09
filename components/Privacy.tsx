import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <a href="#/" className="inline-flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
        </a>
        
        <header className="mb-12 border-b border-slate-800 pb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">Privacy Policy</h1>
            <p className="text-slate-400">Last updated: 2025</p>
        </header>

        <main className="space-y-12">
            <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                <p className="text-slate-400 leading-relaxed">
                    Welcome to the portfolio of Asghar Ali ("we," "our," or "us"). We respect your privacy and are committed to protecting the personal information you may provide while using our website. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
                <div className="space-y-4 text-slate-400 leading-relaxed">
                    <p>We collect minimal information to provide a better user experience:</p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-indigo-500">
                        <li><strong>Voluntary Information:</strong> If you contact us via the contact form or email links, we collect your name, email address, and any other information you choose to provide in your message.</li>
                        <li><strong>Cookies & Local Storage:</strong> We use local storage to remember your preferences (such as your cookie consent choice or AI chat history) to enhance your browsing experience.</li>
                    </ul>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                <p className="text-slate-400 leading-relaxed">
                    We use the information we collect solely for the following purposes:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-400 leading-relaxed marker:text-indigo-500">
                    <li>To respond to your inquiries or messages.</li>
                    <li>To improve the functionality and performance of our website.</li>
                    <li>To maintain the security of our website.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Data Sharing</h2>
                <p className="text-slate-400 leading-relaxed">
                    We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners and trusted affiliates for the purposes outlined above.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
                <p className="text-slate-400 leading-relaxed">
                    If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
                    <a href="mailto:asgharansari053@gmail.com" className="text-indigo-400 hover:text-indigo-300 ml-1">asgharansari053@gmail.com</a>
                </p>
            </section>
        </main>
      </div>
    </div>
  );
};

export default Privacy;