import React from 'react';
import arogyonShowcaseImg from '../../assets/arogyon-showcase.png';

const ArogyonShowcaseLayout = ({ onOpenPage }) => {
    return (
        <section className="relative w-full min-h-screen flex justify-center items-center bg-white overflow-hidden pb-10 snap-start">
            <div
                onClick={() => onOpenPage && onOpenPage('arogyon')}
                className="relative w-full h-[90vh] mx-6 rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/80 cursor-pointer"
            >
                <img
                    src={arogyonShowcaseImg}
                    alt="Arogyon — Ideas. Designs. Real Impact."
                    className="w-full h-full object-cover object-center"
                />
            </div>
        </section>
    );
};

export default ArogyonShowcaseLayout;
