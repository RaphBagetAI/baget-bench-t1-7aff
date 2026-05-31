"use client";

import React from 'react';

const CheckIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ZapIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const UsersIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const InboxIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

export default function LandingPage() {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
                <InboxIcon className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Inboxly</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
              <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
              <a href="#waitlist" className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-all shadow-sm hover:shadow-md active:scale-95">
                Join Waitlist
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6 animate-fade-in opacity-0 [animation-fill-mode:forwards]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                AI-Powered Support is here
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto leading-[1.1] animate-fade-in opacity-0 [animation-fill-mode:forwards] [animation-delay:100ms]">
                Stop drowning in support emails. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Start solving faster.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in opacity-0 [animation-fill-mode:forwards] [animation-delay:200ms]">
                Inboxly turns your messy customer support inbox into a collaborative powerhouse. AI-driven triage, shared ownership, and lightning-fast responses.
              </p>
              
              <div id="waitlist" className="max-w-md mx-auto animate-fade-in opacity-0 [animation-fill-mode:forwards] [animation-delay:300ms]">
                {submitted ? (
                  <div className="bg-blue-50 border border-blue-100 text-blue-700 p-6 rounded-2xl">
                    <h3 className="font-bold text-lg mb-1 flex items-center justify-center gap-2">
                      <CheckIcon className="w-5 h-5" /> You're on the list!
                    </h3>
                    <p>We'll notify you as soon as early access opens.</p>
                  </div>
                ) : (
                  <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      required
                      className="flex-grow px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white shadow-sm"
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 active:scale-[0.98]"
                    >
                      Join Waitlist
                    </button>
                  </form>
                )}
                {!submitted && (
                  <p className="mt-4 text-sm text-slate-500">
                    Join 200+ teams waiting for early access.
                  </p>
                )}
              </div>
            </div>
          </div>
          
          {/* Background Decorative Element */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-6xl h-full opacity-10 blur-3xl pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400 rounded-full"></div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl tracking-tight">Everything you need to scale support</h2>
              <p className="mt-4 text-lg text-slate-600">Built for modern B2B teams who care about customer experience.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Triage & Routing",
                  desc: "Our AI automatically categorizes incoming emails, detects sentiment, and routes them to the right team member instantly.",
                  icon: <ZapIcon />
                },
                {
                  title: "Shared Team Inbox",
                  desc: "Collaborate in real-time. See who's viewing an email, leave internal notes, and assign owners without messy CC threads.",
                  icon: <UsersIcon />
                },
                {
                  title: "Smart Autoreplies",
                  desc: "Draft responses instantly based on your historical data. Review, edit, and send in seconds, not minutes.",
                  icon: <CheckIcon />
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all text-left">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-12 tracking-tight">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: "How does the AI triage work?",
                  a: "Inboxly uses advanced LLMs to analyze the intent and urgency of incoming emails. It can distinguish between a technical bug, a billing inquiry, or a sales lead with 98% accuracy."
                },
                {
                  q: "Can we use our own email server?",
                  a: "Yes, you can connect your existing G Suite, Outlook, or any custom SMTP/IMAP server. Inboxly sits on top of your existing infrastructure."
                },
                {
                  q: "When will Inboxly be available?",
                  a: "We are currently in private beta with a handful of selected partners. We plan to start rolling out early access to our waitlist in Q3 2024."
                }
              ].map((item, i) => (
                <div key={i} className="group border border-slate-100 rounded-2xl p-6 hover:bg-slate-50 transition-colors">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2 flex justify-between items-center">
                    {item.q}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-900 relative overflow-hidden mx-4 my-20 rounded-[32px]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Ready to transform your support?</h2>
            <p className="text-slate-400 mb-10 text-lg">Join the future of customer communication today.</p>
            <a href="#waitlist" className="inline-block bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl active:scale-95">
              Get Early Access
            </a>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <InboxIcon className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900 tracking-tight text-xl">Inboxly</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Inboxly Inc. Empowering support teams.
          </p>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
