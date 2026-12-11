import React from 'react';
import { KineticMarkStrip } from './KineticMatrixLayout';

const CareersHomeLayout = ({ onOpenCareers }) => {
    return (
        <section className="relative w-full py-12 sm:py-16 m-0 bg-white overflow-hidden font-sans">
            <div className="w-full h-14 sm:h-16 md:h-20 bg-black">
                <KineticMarkStrip onClick={onOpenCareers} />
            </div>
        </section>
    );
};

export default CareersHomeLayout;
