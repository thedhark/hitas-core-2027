import React from 'react';
import cloudsLayer from '../../assets/comet-banner/behold-1-clouds.webp';
import lightLayer from '../../assets/comet-banner/behold-1-light.webp';
import foreLayer from '../../assets/comet-banner/behold-1-fore.webp';

export default function CometExploreBanner() {
  return (
    <section className="relative w-full py-16 px-4 md:px-12 flex flex-col justify-center items-center bg-white overflow-hidden">
      <div className="relative w-full max-w-[1300px] h-[480px] rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/80 bg-[#050814]">
        <img
          src={cloudsLayer}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 select-none"
        />
        <img
          src={lightLayer}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center z-[1] mix-blend-screen select-none"
        />
        <img
          src={foreLayer}
          alt="Starlight Horizon"
          className="relative w-full h-full object-cover object-center z-[2] select-none"
        />
      </div>
    </section>
  );
}
