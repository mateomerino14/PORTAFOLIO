import {useState} from 'react';
import {motion} from 'framer-motion';
import {Download} from 'lucide-react';
import NavLinks from './NavLinks';
import MenuToggle from './MenuToggle';
import MobileMenu from './MobileMenu';
import {useActiveStop} from '../../features/journey/hooks/useJourneyState';
import useScrolledPast from '../../hooks/shared/useScrolledPast';
import {scrollToSection, scrollToTop} from '../../utils/scroll';
import {EASE_OUT} from '../../constants';
import {NAV_ITEMS} from '../../constants/navigation';
import {PROFILE} from '../../data/profile';

const styles = {
  header: 'fixed inset-x-0 top-0 z-50 px-4 pt-4',
  nav: 'mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 md:px-6 lg:pt-2.5 lg:pb-4',
  navSolid: 'border-line bg-ink/70 backdrop-blur-xl',
  navClear: 'border-transparent bg-transparent',
  brand: 'flex cursor-pointer items-center gap-2 font-display text-lg font-extrabold',
  logo: 'grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-sm text-ink',
  brandName: 'hidden sm:inline',
  actions: 'flex items-center gap-2',
  cvGroup: 'hidden items-center gap-1 rounded-lg border border-line py-1 pr-1 pl-3 text-sm sm:flex',
  cvLabel: 'mr-1 flex items-center gap-2 font-medium',
  cvLink: 'rounded-md px-2.5 py-1 font-mono text-xs text-fog transition-colors hover:bg-accent hover:text-ink',
};

const scrollThresholdPx = 40;
const downloadIconSize = 16;
const headerMotion = {
  initial: {y: -80, opacity: 0},
  animate: {y: 0, opacity: 1},
  transition: {delay: 0.3, duration: 0.8, ease: EASE_OUT},
};

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeId = useActiveStop().groupId;
  const isScrolled = useScrolledPast(scrollThresholdPx);

  const handleNavigate = (sectionId) => {
    setIsMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <>
      <motion.header className={styles.header} {...headerMotion}>
        <nav className={`${styles.nav} ${isScrolled ? styles.navSolid : styles.navClear}`}>
          <button type="button" className={styles.brand} onClick={scrollToTop}>
            <span className={styles.logo}>{PROFILE.initials}</span>
            <span className={styles.brandName}>{PROFILE.shortName}</span>
          </button>
          <NavLinks items={NAV_ITEMS} activeId={activeId} onNavigate={handleNavigate} />
          <div className={styles.actions}>
            <div className={styles.cvGroup}>
              <span className={styles.cvLabel}>
                <Download size={downloadIconSize} />
                CV
              </span>
              {PROFILE.cvFiles.map((file) => (
                <a key={file.id} href={file.url} download={file.fileName} target="_blank" rel="noreferrer" aria-label={`Descargar CV en ${file.label}`} title={file.label} className={styles.cvLink}>
                  {file.shortLabel}
                </a>
              ))}
            </div>
            <MenuToggle isOpen={isMenuOpen} onToggle={() => setIsMenuOpen((previous) => !previous)} />
          </div>
        </nav>
      </motion.header>
      <MobileMenu isOpen={isMenuOpen} items={NAV_ITEMS} activeId={activeId} cvFiles={PROFILE.cvFiles} onNavigate={handleNavigate} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

export default Navbar;
