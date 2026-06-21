import React, { useState, useEffect, useMemo, Suspense, useRef } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Section from './components/Section';
import ProjectCard from './components/ProjectCard';
import PublicationCard from './components/PublicationCard';
import InsightCard from './components/InsightCard';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dock from './components/Dock';
import Spotlight from './components/Spotlight';
import { useTheme } from './hooks/useTheme';
import { useStore } from './store/useStore';
import Modal from './components/Modal';
import ProjectForm from './components/ProjectForm';
import ProjectDetails from './components/ProjectDetails';
import PublicationForm from './components/PublicationForm';
import InsightForm from './components/InsightForm';
import AdminPanel from './components/AdminPanel';
import { Project, Publication, Insight } from './types';
import { XIcon, SparklesIcon } from './components/icons';
import { audioManager } from './utils/audioManager';
import { useSoundEffects } from './hooks/useSoundEffects';
import TimeDisplay from './components/TimeDisplay';
import ProjectFilter from './components/ProjectFilter';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Experience from './components/Experience';
import WorkSnippets from './components/WorkSnippets';
import Books from './components/Books';
import Testimonials from './components/Testimonials';
import Preloader from './components/Preloader';
import CommandPalette from './components/CommandPalette';
import NewsTicker from './components/NewsTicker';
import PortfolioGPT from './components/PortfolioGPT';
import ResumeViewer from './components/ResumeViewer';
import SystemMonitor from './components/SystemMonitor';
import Toast from './components/Toast';
import Loader from './components/Loader';
import HandScroll from './components/HandScroll';
import ThemeShutter from './components/ThemeShutter';
import BooksArchive from './components/BooksArchive';
// Removed NexusPricing and NewsTicker imports as they were removed from the UI

const ModelViewer = React.lazy(() => import('./components/ModelViewer'));

type ModalType = 'project' | 'publication' | 'insight' | 'project-details' | null;

const App: React.FC = () => {
    const { theme } = useTheme();
    const { 
        projects, 
        publications, 
        insights, 
        addProject, 
        addPublication, 
        addInsight, 
        modelViewerUrl, 
        closeModelViewer, 
        fetchData,
        isResumeOpen,
        closeResume,
        isHandScrollActive,
        isAdminOpen,
        closeAdmin
    } = useStore();
    const [modalOpen, setModalOpen] = useState<ModalType>(null);
    const [currentItem, setCurrentItem] = useState<Project | Publication | Insight | null>(null);
    const [activeProjectCategory, setActiveProjectCategory] = useState('All');
    const [activeProjectTag, setActiveProjectTag] = useState('All');
    const { playClose } = useSoundEffects();
    const [isPreloading, setIsPreloading] = useState(true);
    const pointerFrame = useRef<number | null>(null);
    const pointerPosition = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const syncPointer = (e: MouseEvent) => {
            pointerPosition.current = { x: e.clientX, y: e.clientY };

            if (pointerFrame.current !== null) return;

            pointerFrame.current = window.requestAnimationFrame(() => {
                const { x, y } = pointerPosition.current;
                document.documentElement.style.setProperty('--x', x.toFixed(2));
                document.documentElement.style.setProperty('--y', y.toFixed(2));
                document.documentElement.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
                document.documentElement.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
                pointerFrame.current = null;
            });
        };
        window.addEventListener('mousemove', syncPointer);
        return () => {
            window.removeEventListener('mousemove', syncPointer);
            if (pointerFrame.current !== null) {
                window.cancelAnimationFrame(pointerFrame.current);
            }
        };
    }, []);

    useEffect(() => {
        fetchData();
        
        const initAudioOnInteraction = () => {
            audioManager.init();
            window.removeEventListener('click', initAudioOnInteraction);
            window.removeEventListener('keydown', initAudioOnInteraction);
        };
        window.addEventListener('click', initAudioOnInteraction);
        window.addEventListener('keydown', initAudioOnInteraction);

        return () => {
            window.removeEventListener('click', initAudioOnInteraction);
            window.removeEventListener('keydown', initAudioOnInteraction);
        };
    }, [fetchData]);

    const handleOpenModal = (type: ModalType, item: Project | Publication | Insight | null = null) => {
        setCurrentItem(item);
        setModalOpen(type);
    };

    const handleCloseModal = () => {
        setModalOpen(null);
        setCurrentItem(null);
    };
    
    const handleCloseModelViewer = () => {
        playClose();
        closeModelViewer();
    };

    const getModalContent = () => {
        switch (modalOpen) {
            case 'project':
                return <ProjectForm project={currentItem as Project | null} onClose={handleCloseModal} onSubmit={addProject} />;
            case 'project-details':
                return <ProjectDetails project={currentItem as Project} onClose={handleCloseModal} />;
            case 'publication':
                return <PublicationForm publication={currentItem as Publication | null} onClose={handleCloseModal} onSubmit={addPublication} />;
            case 'insight':
                return <InsightForm insight={currentItem as Insight | null} onClose={handleCloseModal} onSubmit={addInsight} />;
            default:
                return null;
        }
    };

    const allProjectTags = useMemo(() => {
        const tags = new Set<string>();
        projects.forEach(project => {
            project.tags.forEach(tag => tags.add(tag));
        });
        return Array.from(tags).sort();
    }, [projects]);

    const filteredProjects = useMemo(() => {
        let result = projects;
        if (activeProjectCategory !== 'All') {
            result = result.filter(project => project.category === activeProjectCategory);
        }
        if (activeProjectTag !== 'All') {
            result = result.filter(project => project.tags.includes(activeProjectTag));
        }
        return result;
    }, [projects, activeProjectCategory, activeProjectTag]);
    
    return (
        <div className={`app ${theme} relative overflow-x-hidden cursor-none`}>
            {isPreloading && <Preloader onComplete={() => setIsPreloading(false)} />}
            
            <ThemeShutter />
            <Toast />
            <CustomCursor />
            <ScrollProgress />
            <CommandPalette />
            <PortfolioGPT />
            <SystemMonitor />
            
            {isHandScrollActive && <HandScroll />}
            
            <ResumeViewer isOpen={isResumeOpen} onClose={closeResume} />

            {/* Admin Hub */}
            <Modal isOpen={isAdminOpen} onClose={closeAdmin} variant="fullscreen">
                <AdminPanel />
            </Modal>

            <Spotlight>
                <div data-glow className={`bg-transparent text-text-primary font-sans relative z-10 transition-opacity duration-1000 ${isPreloading ? 'opacity-0' : 'opacity-100'}`}>
                    <style dangerouslySetInnerHTML={{ __html: `
                        [data-glow] {
                            --base: 220;
                            --spread: 200;
                            --radius: 0;
                            --border: 1;
                            --backdrop: transparent;
                            --size: 400;
                            --outer: 0.1;
                            --border-size: calc(var(--border, 1) * 1px);
                            --spotlight-size: calc(var(--size, 400) * 1px);
                            --hue: calc(var(--base) + (var(--xp, 0) * var(--spread, 0)));
                            background-image: radial-gradient(
                                var(--spotlight-size) var(--spotlight-size) at
                                calc(var(--x, 0) * 1px)
                                calc(var(--y, 0) * 1px),
                                hsl(var(--hue, 210) 100% 70% / 0.15), transparent
                            ) !important;
                            background-attachment: fixed !important;
                        }
                    ` }} />
                    <Header />
                    <main>
                        <Hero />
                        <Section id="work" title="Work">
                            <WorkSnippets />
                        </Section>
                        <Books />
                        <About onSelectCategory={setActiveProjectCategory} />
                        <Experience />
                        
                        <Section id="projects" title="Works_Archive" onAdd={() => handleOpenModal('project')}>
                             <div className="flex flex-col gap-8 mb-16">
                                <div className="flex flex-wrap gap-2 items-center">
                                    <div className="text-[7px] font-mono tracking-[0.5em] text-white/20 uppercase mr-4">Category_Gate</div>
                                    {['All', 'UI/UX Design', 'Books', 'Fullstack', 'Problem Solving', 'Deployed Website'].map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveProjectCategory(cat)}
                                            className={`px-6 py-2.5 rounded-lg text-[9px] font-display font-black uppercase tracking-[0.3em] transition-all duration-1000 ${
                                                activeProjectCategory === cat 
                                                ? 'bg-white text-black shadow-[0_20px_40px_rgba(255,255,255,0.1)] scale-105' 
                                                : 'bg-white/[0.01] text-white/20 border border-white/[0.03] hover:border-white/10 hover:text-white/40'
                                            }`}
                                        >
                                            {cat.replace(' ', '_')}
                                        </button>
                                    ))}
                                </div>
                                
                                <motion.div 
                                    key={activeProjectCategory}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="max-w-3xl border-l border-white/10 pl-8 md:pl-12"
                                >
                                    <h4 className="text-2xl md:text-3xl text-white font-display tracking-tighter mb-4 uppercase leading-none">
                                        {activeProjectCategory === 'All' ? 'Integrated_Inventory' : `${activeProjectCategory.replace(' ', '_')}_Repository`}
                                    </h4>
                                    <p className="text-sm md:text-base text-white/30 font-light leading-relaxed tracking-tight max-w-2xl">
                                        {activeProjectCategory === 'All' && 'A comprehensive collection of strategic digital assets and engineering logic cycles. Each node represents a distinct phase of technical evolution.'}
                                        {activeProjectCategory === 'UI/UX Design' && 'Focusing on spatial awareness, high-fidelity motion systems, and tactile digital interfaces that redefine human-computer interaction.'}
                                        {activeProjectCategory === 'Books' && 'Interactive manuscripts and strategic research archives focused on frontier AI architectures and digital leadership methodologies.'}
                                        {activeProjectCategory === 'Fullstack' && 'End-to-end engineering cycles featuring modern industrial-grade stacks and high-dimensional logic protocols.'}
                                        {activeProjectCategory === 'Problem Solving' && 'Algorithmic refinements, complex data analysis, and advanced logic for high-dimensional technical systems.'}
                                        {activeProjectCategory === 'Deployed Website' && 'Live production environments engineered for high performance, infinite scale, and premium UX delivery.'}
                                    </p>
                                </motion.div>
                                
                                {activeProjectCategory !== 'Books' && (
                                    <ProjectFilter 
                                        tags={allProjectTags} 
                                        activeTag={activeProjectTag} 
                                        onSelectTag={setActiveProjectTag} 
                                    />
                                )}
                             </div>
                            
                            {activeProjectCategory === 'Books' ? (
                                <div className="relative group">
                                     <div className="absolute inset-0 bg-white/[0.01] blur-3xl opacity-50 -z-10 rounded-full"></div>
                                     <BooksArchive isSimple={true} />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
                                    {filteredProjects.map((project, i) => (
                                        <ProjectCard 
                                            key={project.id} 
                                            project={project} 
                                            staggerIndex={i} 
                                            onViewDetails={(p) => handleOpenModal('project-details', p)}
                                        />
                                    ))}
                                </div>
                            )}
                        </Section>

                        <Section id="publications" title="Exhibition_Space" onAdd={() => handleOpenModal('publication')}>
                            <div className="space-y-10">
                                {publications.map(pub => (
                                    <PublicationCard key={pub.id} publication={pub} />
                                ))}
                            </div>
                        </Section>

                        <Section id="insights" title="Theory_Labs" onAdd={() => handleOpenModal('insight')}>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {insights.map((insight, i) => (
                                    <InsightCard key={insight.id} insight={insight} staggerIndex={i} />
                                ))}
                            </div>
                        </Section>
                        
                        <Contact />
                    </main>
                    <Footer />
                    
                    <Modal 
                        isOpen={!!modalOpen} 
                        onClose={handleCloseModal}
                        variant={modalOpen === 'project-details' ? 'fullscreen' : 'default'}
                    >
                        {getModalContent()}
                    </Modal>
                    
                    {modelViewerUrl && (
                        <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
                            <div className="modal-overlay fixed inset-0 bg-black/80 backdrop-blur-md" onClick={handleCloseModal} />
                            <div className="modal-content w-full h-full max-w-5xl max-h-[85vh] relative">
                                <Suspense fallback={<div className="flex items-center justify-center h-full text-white"><Loader size="lg" /></div>}>
                                    <ModelViewer modelUrl={modelViewerUrl} />
                                </Suspense>
                            </div>
                             <button
                                onClick={handleCloseModelViewer}
                                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/20 rounded-full p-2"
                            >
                                <XIcon size={32} />
                            </button>
                        </div>
                    )}
                </div>
            </Spotlight>
            <Dock />
            <TimeDisplay />
        </div>
    );
};

export default App;
