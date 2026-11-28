import { Analytics } from '@vercel/analytics/react'
import { Navbar } from './components/Navbar'
import { About } from './sections/About'
import { CaseStudies } from './sections/CaseStudies'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Skills } from './sections/Skills'
import { ApplyMatePage } from './pages/ApplyMatePage'

export default function App() {
    if (window.location.pathname.replace(/\/$/, '') === '/projects/applymate-ai') {
        return <ApplyMatePage />
    }
    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navbar />
            <main id="main">
                <Hero />
                <About />
                <Experience />
                <Skills />
                <CaseStudies />
                <Contact />
            </main>
            <Footer />
            <Analytics />
        </>
    )
}
