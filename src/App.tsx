import { lazy, Suspense, useState } from 'react'
import { BackgroundEffects } from './components/common/BackgroundEffects'
import { CursorGlow } from './components/motion/CursorGlow'
import { Header } from './components/layout/Header'
import { MotionProvider } from './components/motion/MotionProvider'
import { ReducedMotionProvider } from './components/motion/ReducedMotionProvider'
import { SmoothScrollProvider } from './components/motion/SmoothScrollProvider'
import { Hero } from './sections/Hero/Hero'
import { Intro } from './sections/Intro/Intro'
import { PortalExperience } from './components/PortalExperience/PortalExperience'
import { WhatsAppLead } from './components/WhatsAppLead/WhatsAppLead'
import { CinematicExperience } from './components/experience/CinematicExperience'
import { CodeToMarket } from './sections/CodeToMarket/CodeToMarket'
import { FinalManifesto } from './sections/FinalManifesto/FinalManifesto'
import { PremiumInteractions } from './components/experience/PremiumInteractions'
import { AICommandCenter } from './sections/AICommandCenter/AICommandCenter'
import { AILaboratory } from './sections/AILaboratory/AILaboratory'
import { DevClubHistoryExperience } from './sections/DevClubHistoryExperience/DevClubHistoryExperience'
import { Companies } from './sections/Companies/Companies'

const LearningPaths = lazy(() => import('./sections/LearningPaths/LearningPaths').then(module => ({ default: module.LearningPaths })))
const Footer = lazy(() => import('./sections/Footer/Footer').then(module => ({ default: module.Footer })))

export default function App() {
  const [introVisible, setIntroVisible] = useState(true)
  return <ReducedMotionProvider><MotionProvider><SmoothScrollProvider>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a><BackgroundEffects /><CursorGlow />
    <PortalExperience />
    <CinematicExperience />
    <PremiumInteractions />
    {introVisible ? <Intro onEnter={() => setIntroVisible(false)} /> : <div className="site-shell is-ready"><Header /><main id="conteudo"><Hero /><Companies /><Suspense fallback={null}><LearningPaths /></Suspense><AICommandCenter /><AILaboratory /><CodeToMarket /><FinalManifesto /><DevClubHistoryExperience /></main><WhatsAppLead /><Suspense fallback={null}><Footer /></Suspense></div>}
  </SmoothScrollProvider></MotionProvider></ReducedMotionProvider>
}
