import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopButton from '@/components/layout/TopButton';
import KeyVisual from '@/components/sections/KeyVisual';
import Contact from '@/components/sections/Contact';
import About from '@/components/sections/About';
import Work from '@/components/sections/Work';
import Skills from '@/components/sections/Skills';
import styles from './page.module.scss';

export default function HomePage() {
  return (
    <>
      <a href="#content" className="skip-link">
        본문 바로가기
      </a>
      <Header />
      <main id="content" className={styles.main}>
        <KeyVisual />
        <Contact />
        <About />
        <Work />
        <Skills />
      </main>
      <Footer />
      <TopButton />
    </>
  );
}
