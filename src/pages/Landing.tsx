import { Header } from "../app/components/landing/Header";
import { Hero } from "../app/components/landing/Hero";
import { Benefits } from "../app/components/landing/Benefits";
import { Stats } from "../app/components/landing/Stats";
import { SystemPreview } from "../app/components/landing/SystemPreview";
import { CTA } from "../app/components/landing/CTA";
import { Footer } from "../app/components/landing/Footer";

export function Landing() {
    return (
        <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
            <Header />
            <Hero />
            <Benefits />
            <Stats />
            <SystemPreview />
            <CTA />
            <Footer />
        </div>
    );
}