import React from 'react';
import { useNavigate } from "react-router-dom";   // ⬅ added
import Ai1 from '../assets/Ai1.png';
import Ai from '../assets/Ai.jpg';
import Ai3 from '../assets/Ai3.png';
import Ai2 from '../assets/Ai2.png';
import Ai4 from '../assets/Ai4.png';
import Ai5 from '../assets/Ai5.png';
import Ai6 from '../assets/Ai6.png';

const OurPartner = () => {

  const navigate = useNavigate();   // ⬅ added

  const cardsData = [
    {
      image: Ai1,
      name: 'Sacred Scents',
      handle: 'Sacredscents.vercel.app',
      description: "Perfumes"
    },
    {
      image: Ai3,
      name: 'A&S Enterprises',
      handle: '@A&S Enterprises',
      description: "AI"
    },
    {
      image: Ai2,
      name: 'SkyrowX',
      handle: '@SkyrowX.com',
      description: "AI"
    },
    {
      image: Ai4,
      name: 'USF Company',
      handle: 'usfhoustonmoving.com',
      description: "AI"
    },
    {
      image: Ai5,
      name: 'AI In Marketing',
      handle: '@sharkminds AI',
      description: "AI"
    },
  ];

  const CreateCard = ({ card }) => (
    <div className="p-2 rounded-lg mx-4 hover:shadow-lg transition-all duration-200 w-72 h-25 shrink-0 bg-white">
      <div className="flex gap-2">
        <img className="w-11 h-11 rounded-full" src={card.image} alt="User Image" />
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <p>{card.name}</p>
          </div>
          <span className="text-xs text-slate-500">{card.handle}</span>
        </div>
      </div>
     
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-96%); }
        }
        .marquee-inner { animation: marqueeScroll 25s linear infinite; }
        .marquee-reverse { animation-direction: reverse; }
      `}</style>

      <div className="text-center font-bold text-4xl mt-5">
        Our <span className='text-[#84e3f8]'>Partners</span> 
      </div>

      <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
        <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
          {[...cardsData, ...cardsData].map((card, index) => (
            <CreateCard key={index} card={card} />
          ))}
        </div>
      </div>

      <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
        <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-10 pb-5">
          {[...cardsData, ...cardsData].map((card, index) => (
            <CreateCard key={index} card={card} />
          ))}
        </div>
      </div>
    </>
  );
};

export default OurPartner;
