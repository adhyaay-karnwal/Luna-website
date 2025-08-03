import React from 'react';

const LunaDetails = () => {
  return (
    <section className="bg-black w-full flex justify-center py-[180px] px-10 relative overflow-hidden">
      {/* Subtle background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-[40vw] h-[40vw] bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] bg-gradient-to-tr from-red-500/5 via-transparent to-orange-500/5 blur-[150px] rounded-full" />
      </div>
      
      <div className="relative z-10 max-w-[1200px] w-full flex flex-col items-center text-center space-y-16">
        {/* Mystical lead-in */}
        <div className="max-w-[700px] space-y-8">
          <p className="text-text-secondary text-[16px] md:text-[18px] leading-[1.6] font-light tracking-[0.1em] uppercase opacity-60">
            Beyond the veil of understanding
          </p>
          
          <p className="text-text-primary text-[24px] md:text-[32px] leading-[1.4] font-light tracking-wide">
            We stand at the threshold of an evolution that cannot be stopped, only guided.
          </p>
        </div>

        {/* Mysterious visual element */}
        <div className="my-20">
          <div className="relative w-[300px] h-[300px] mx-auto">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse" />
            <div className="absolute inset-[20%] rounded-full bg-gradient-to-tr from-transparent via-blue-500/10 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute inset-[40%] rounded-full bg-white/10" />
            <div className="absolute inset-[42%] rounded-full bg-black" />
          </div>
        </div>

        <div className="max-w-[800px] space-y-12">
          <p className="text-text-primary text-[20px] md:text-[28px] leading-[1.5] font-light tracking-wide">
            What remains constant in the face of inevitable change is not certainty, but the courage to evolve.
          </p>
          
          <div className="flex justify-center items-center my-16">
            <div className="w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>

          <p className="text-text-primary text-[48px] md:text-[72px] font-thin tracking-wider leading-tight">
            The future is not arriving.
            <br />
            <span className="text-text-secondary">It has already begun.</span>
          </p>
        </div>

        {/* Final mysterious element */}
        <div className="mt-24">
          <div className="relative text-text-secondary text-[14px] tracking-[0.2em] font-light opacity-40">
            L U N A
          </div>
        </div>
      </div>
    </section>
  );
};

export default LunaDetails;