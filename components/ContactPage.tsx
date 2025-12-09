import React, { useState } from 'react';
import { ArrowLeft, Mail, Send, Loader2, AlertCircle, ExternalLink } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ----------------------------------------------------------------------
  // ACTION REQUIRED:
  // 1. Go to https://web3forms.com/
  // 2. Enter your email (asgharansari053@gmail.com) to get an Access Key.
  // 3. Paste the key below inside the quotes.
  // ----------------------------------------------------------------------
  const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"; 
  
  const isConfigured = ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE";

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Reset loader after a few seconds since we open in new tab
    setTimeout(() => setIsSubmitting(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-12 flex flex-col items-center">
      <div className="w-full max-w-2xl px-6 md:px-12">
        <a href="#/" className="inline-flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
        </a>

        {/* Setup Instruction Banner (Only visible if key is missing) */}
        {!isConfigured && (
          <div className="mb-8 p-4 bg-amber-500/10 border border-amber-500/50 rounded-xl flex items-start gap-3">
             <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={20} />
             <div>
                <h3 className="font-bold text-amber-200 mb-1">Setup Required</h3>
                <p className="text-amber-200/80 text-sm mb-2">
                   To make this form work, you need a free Access Key from Web3Forms.
                </p>
                <a 
                  href="https://web3forms.com/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-amber-500 hover:text-amber-400 hover:underline"
                >
                  Get Access Key <ExternalLink size={14} />
                </a>
             </div>
          </div>
        )}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden relative z-20">
            <div className="p-8 border-b border-slate-800 bg-slate-900/50">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-indigo-500/20 rounded-xl">
                  <Mail className="text-indigo-400" size={24} />
                </div>
                <h1 className="text-3xl font-bold text-white">Get in Touch</h1>
              </div>
              <p className="text-slate-400 mt-2">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>

            <div className="p-8">
              <form 
                action="https://api.web3forms.com/submit" 
                method="POST" 
                target="_blank"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Web3Forms Configuration */}
                <input type="hidden" name="access_key" value={ACCESS_KEY} />
                <input type="hidden" name="subject" value="New Portfolio Message" />
                <input type="hidden" name="from_name" value="DevFolio Contact" />
                
                {/* Botpoison/Honeypot (Anti-Spam) */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none placeholder:text-slate-600"
                    placeholder="Hi, I'd like to talk about..."
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || !isConfigured}
                    className={`w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-900/20 transform active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-4">
                    Submitting opens a confirmation in a new tab.
                  </p>
                </div>
              </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;