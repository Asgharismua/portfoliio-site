import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, FileText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms' | null;
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield className="text-indigo-400" size={20} />,
      text: (
        <div className="space-y-4 text-slate-300">
          <p><strong>Last Updated: 2025</strong></p>
          <p>This Privacy Policy describes how I collect, use, and share information when you visit my portfolio.</p>
          <h4 className="text-white font-semibold">Information Collection</h4>
          <p>This website does not collect personal data purely by browsing. If you use the contact form, the information you enter (Name, Email, Message) is used solely to generate an email draft on your device.</p>
          <h4 className="text-white font-semibold">Cookies</h4>
          <p>This site may use local storage to remember your preferences (such as the state of the AI assistant). No third-party tracking cookies are actively used for advertising.</p>
          <h4 className="text-white font-semibold">Contact</h4>
          <p>For any privacy-related questions, please contact me via the email provided in the contact section.</p>
        </div>
      )
    },
    terms: {
      title: 'Terms of Service',
      icon: <FileText className="text-indigo-400" size={20} />,
      text: (
        <div className="space-y-4 text-slate-300">
          <p><strong>Last Updated: 2025</strong></p>
          <p>By accessing this website, you agree to be bound by these Terms of Service.</p>
          <h4 className="text-white font-semibold">Use License</h4>
          <p>Permission is granted to view the materials (information or software) on this website for personal, non-commercial transitory viewing only.</p>
          <h4 className="text-white font-semibold">Disclaimer</h4>
          <p>The materials on this website are provided on an 'as is' basis. I make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties of merchantability or fitness for a particular purpose.</p>
          <h4 className="text-white font-semibold">Intellectual Property</h4>
          <p>The project descriptions, code samples, and visual designs are the intellectual property of Asghar Ali unless otherwise stated.</p>
        </div>
      )
    }
  };

  const currentContent = type ? content[type] : null;

  return (
    <AnimatePresence>
      {isOpen && currentContent && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed z-[70] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  {currentContent.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{currentContent.title}</h3>
              </div>
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors p-1 hover:bg-slate-800 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {currentContent.text}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LegalModal;