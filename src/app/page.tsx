import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import About from '@/components/About/About'
import Advantages from '@/components/Advantages/Advantages'
import Services from '@/components/Services/Services'
import Process from '@/components/Process/Process'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Advantages />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}