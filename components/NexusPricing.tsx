import React from 'react';
import { PricingContainer, PricingPlan } from './ui/pricing-container';

const DEMO_PLANS: PricingPlan[] = [
    {
        name: "Starter",
        monthlyPrice: 29,
        yearlyPrice: 290,
        features: ["1 User", "1 Project", "5GB Storage", "Basic Support"],
        isPopular: false,
        accent: "bg-rose-500",
        rotation: -2
    },
    {
        name: "Pro",
        monthlyPrice: 99,
        yearlyPrice: 990,
        features: ["5 Users", "3 Projects", "100GB Storage", "Priority Support"],
        isPopular: true,
        accent: "bg-blue-500",
        rotation: 1
    },
    {
        name: "Enterprise",
        monthlyPrice: 199,
        yearlyPrice: 1990,
        features: ["Unlimited Users", "6 Projects", "1TB Storage", "24/7 Support"],
        isPopular: false,
        accent: "bg-purple-500",
        rotation: 2
    }
];

const NexusPricing: React.FC = () => {
    return (
        <section id="nexus-pricing" className="py-24 bg-transparent relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover"
                >
                    <source src="/2.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black" />
            </div>
            <div className="relative z-10">
                <PricingContainer
                    title="Scale With Precision"
                    plans={DEMO_PLANS}
                />
            </div>
        </section>
    );
};

export default NexusPricing;
