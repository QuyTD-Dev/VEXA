import React from 'react';

const CallToAction = () => {
  return (
    <section className="px-6 max-w-7xl mx-auto my-20">
      <div className="relative rounded-[2.5rem] overflow-hidden bg-surface-dark border border-primary/20 p-12 lg:p-24 text-center">
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-50%] left-[20%] w-[60%] h-[200%] bg-primary/5 rotate-45 blur-[80px]"></div>
          <div className="absolute bottom-[-20%] right-[10%] w-[40%] h-[100%] bg-accent/5 rotate-12 blur-[100px]"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
          Ready to start your journey?
        </h2>
        <p className="text-slate-300 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
          Create an account in minutes and get a <span className="text-primary font-bold">$50 welcome bonus</span> for your first trade.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="h-14 px-10 bg-white text-black font-bold text-lg rounded-xl hover:bg-slate-200 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
            Create Free Account
          </button>
          <button className="h-14 px-10 bg-primary/10 border border-primary/30 text-white font-bold text-lg rounded-xl hover:bg-primary/20 transition-colors hover:-translate-y-1 transform duration-200 backdrop-blur-sm">
            Download App
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
