import { Achievements } from '@/components/portfolio/achievements'
import { Contact, SiteFooter } from '@/components/portfolio/contact'
import { Experience, QuoteDivider } from '@/components/portfolio/experience'
import { Hero } from '@/components/portfolio/hero'
import { Projects } from '@/components/portfolio/projects'
import { SiteNav } from '@/components/portfolio/site-nav'
import { Skills } from '@/components/portfolio/skills'
import {About} from '@/components/portfolio/about'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <QuoteDivider />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
