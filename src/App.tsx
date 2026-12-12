import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import HeroSection from "./sections/hero-section";
import AboutSection from "./sections/about-section";
import SkillsSection from "./sections/skills-section";
import CertificatesSection from "./sections/certificates-section";
import ProjectsSection from "./sections/projects-section";
import ContactSection from "./sections/contact-section";
import LogoDesignSection from "./sections/logo-design-section";
import LenisScroll from "./components/lenis";
import ProjectDetailPage from "./pages/project-detail-page";
import ScrollProgress from "./components/scroll-progress";
import ScrollEffects from "./components/scroll-effects";

function HomePage() {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <LogoDesignSection />
            <CertificatesSection />
            <ContactSection />
        </>
    );
}

export default function App() {
    const location = useLocation();

    return (
        <>
            <ScrollProgress />
            <ScrollEffects />
            <LenisScroll />
            <Navbar />
            {/* keyed by path so every page change fades/rises in */}
            <div key={location.pathname} className="page-enter">
                <Routes location={location}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                </Routes>
            </div>
            <Footer />
        </>
    );
}
