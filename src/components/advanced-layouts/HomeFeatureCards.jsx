import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Brain, ShieldCheck } from 'lucide-react';

import governanceImg from '../../assets/card_governance.png';
import intelligenceImg from '../../assets/card_intelligence.png';
import securityImg from '../../assets/card_security.png';

const FeatureCard = ({ icon: Icon, title, desc, colorTheme, img, delay }) => {
    const isBlue = colorTheme === 'blue';
    const isOrange = colorTheme === 'orange';
    const isCyan = colorTheme === 'cyan';

    const bgGradient = isBlue ? 'bg-blue-500/15' : isOrange ? 'bg-orange-500/15' : 'bg-cyan-500/15';
    const iconColor = isBlue ? 'text-blue-400' : isOrange ? 'text-orange-400' : 'text-cyan-400';
    const glowColor = isBlue ? 'shadow-blue-500/20' : isOrange ? 'shadow-orange-500/20' : 'shadow-cyan-500/20';
    // Button color variable removed as button is deleted

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col items-center text-center p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-zinc-950 border border-white/10 shadow-xl hover:border-white/20 transition-all duration-300 group h-full"
        >
            {/* Top Section */}
            <div className="flex flex-col items-center w-full min-h-[250px] md:min-h-[300px]">
                {/* Top Icon with Glow */}
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${bgGradient} flex items-center justify-center mb-6 shadow-lg ${glowColor} group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center shadow-sm">
                        <Icon className={`${iconColor}`} size={24} strokeWidth={2.5} />
                    </div>
                </div>

                {/* Text Content */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[260px] mb-8">
                    {desc}
                </p>
            </div>

            {/* Middle Feature Box - Displaying Image */}
            <div
                className={`w-full h-40 md:h-48 rounded-2xl overflow-hidden mb-0 relative shadow-inner transform transition-transform duration-700 ease-out group-hover:scale-[1.02] mt-auto border border-white/10`}
            >
                {/* Image */}
                <img src={img} alt={title} className="w-full h-full object-cover" />

                {/* Subtle Gradient Overlay */}
                {isBlue && <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />}
                {isOrange && <div className="absolute inset-0 bg-orange-900/10 mix-blend-overlay" />}
                {isCyan && <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay" />}

                {/* Glass Gloss */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10" />
            </div>

            {/* Button Removed */}
        </motion.div>
    );
};

const HomeFeatureCards = () => {
    return (
        <section className="w-full py-12 md:py-24 px-4 md:px-12 bg-black">
            <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">

                {/* Card 1 */}
                <FeatureCard
                    icon={BarChart3}
                    title="Governance & Ethics"
                    desc="Unwavering transparency in every interaction. We operate with strict adherence to global compliance and ethical AI standards."
                    colorTheme="blue"
                    img={governanceImg}
                    delay={0.1}
                />

                {/* Card 2 */}
                <FeatureCard
                    icon={Brain}
                    title="Intelligent Core"
                    desc="A unified cognitive layer integrating real-time signals, decision logic, and predictive modeling into your critical infrastructure."
                    colorTheme="orange"
                    img={intelligenceImg}
                    delay={0.2}
                />

                {/* Card 3 */}
                <FeatureCard
                    icon={ShieldCheck}
                    title="Secure & Compliant"
                    desc="Meet the highest standards of data security. End-to-end encryption."
                    colorTheme="cyan"
                    img={securityImg}
                    delay={0.3}
                />

            </div>
        </section>
    );
};

export default HomeFeatureCards;
