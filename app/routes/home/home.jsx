import corporateWebsite from '~/assets/corporate-website.png';
import corporateWebsiteLarge from '~/assets/corporate-website-large.png';
import crmTexture from '~/assets/crm-dashboard.png';
import erpMobileLogin from '~/assets/erp-mobile-login.png';
import erpMobileLoginLarge from '~/assets/erp-mobile-login-large.png';
import erpMobileDashboard from '~/assets/erp-mobile-dashboard.png';
import erpMobileDashboardLarge from '~/assets/erp-mobile-dashboard-large.png';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: config.role,
    description: `Portfolio of ${config.name} — a full stack developer building scalable web applications with React, Next.js, Node.js, and MongoDB.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="CRM systems for business management"
        description="Built CRM applications including Amicare, Icones, and School App with employee management, lead tracking, and profit/loss analytics dashboards"
        buttonText="Get in touch"
        buttonLink="/contact"
        model={{
          type: 'laptop',
          alt: 'GreenCRM dashboard with contacts, deals, and analytics',
          textures: [
            {
              srcSet: `${crmTexture} 1280w`,
              placeholder: crmTexture,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Enterprise ERP platforms"
        description="Developed ERP systems for Minute Infinity, Alpha Traders, and Hatchery with GST calculations, inventory control, accounting modules, and Stripe payments"
        buttonText="Get in touch"
        buttonLink="/contact"
        model={{
          type: 'phone',
          alt: 'ERP mobile login and dashboard screens',
          textures: [
            {
              srcSet: `${erpMobileLogin} 375w, ${erpMobileLoginLarge} 750w`,
              placeholder: erpMobileLogin,
            },
            {
              srcSet: `${erpMobileDashboard} 375w, ${erpMobileDashboardLarge} 750w`,
              placeholder: erpMobileDashboard,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="Modern business & corporate websites"
        description="Created responsive websites for Hills and Cruise, Minute, and Preethy Boutique with Framer Motion animations, 3D scroll effects, and SEO optimization"
        buttonText="Get in touch"
        buttonLink="/contact"
        model={{
          type: 'laptop',
          alt: 'Wanderlust Adventures travel website homepage',
          textures: [
            {
              srcSet: `${corporateWebsite} 1280w, ${corporateWebsiteLarge} 2560w`,
              placeholder: corporateWebsite,
            },
          ],
        }}
      />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
