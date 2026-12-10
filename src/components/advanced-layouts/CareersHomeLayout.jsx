import React from 'react';
import { KineticMarkStrip } from './KineticMatrixLayout';

const CareersHomeLayout = ({ onOpenCareers }) => {
    return (
        <section className="relative w-full p-0 m-0 bg-black overflow-hidden font-sans">
            <div className="w-full h-14 sm:h-16 md:h-20">
                <KineticMarkStrip onClick={onOpenCareers} />
            </div>
        </section>
    );
};

export default CareersHomeLayout;
