import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import config from '~/config.json';
import { baseMeta } from '~/utils/meta';
import { cssProps } from '~/utils/style';
import styles from './resume.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Resume',
    description: `Resume of ${config.name} — ${config.role} specializing in Next.js, React, Node.js, TypeScript, and MongoDB.`,
  });
};

const EXPERIENCES = [
  {
    company: 'Minute Designs',
    role: 'Full Stack Developer',
    period: 'Dec. 2024 – Present',
    location: 'Aluva, Kochi',
    highlights: [
      'Developed and maintained full-stack web applications using Next.js, React, and Node.js',
      'Built responsive, high-performance websites with TypeScript, Framer Motion, and Tailwind CSS',
      'Integrated MongoDB databases with advanced functionalities',
      'Implemented Stripe payment gateway for secure transaction processing',
    ],
  },
  {
    company: 'Stackup Learning Hub',
    role: 'Software Engineer Intern',
    period: 'Aug. 2023 – Mar. 2024',
    location: 'Thiruvananthapuram',
    highlights: [
      'Gained hands-on experience in full-stack web development using MERN technologies',
      'Participated in code reviews and implemented best practices for clean code',
      'Developed and tested various components for web applications',
    ],
  },
];

const PROJECTS = [
  {
    title: 'CRM Systems',
    highlights: [
      'Built CRM applications (Amicare, Icones, School App) using MERN stack, TypeScript, Tailwind CSS, featuring employee management, lead tracking, and profit/loss analytics and dashboards',
      'Integrated MongoDB with advanced aggregations and pagination features',
    ],
  },
  {
    title: 'ERP Solutions',
    highlights: [
      'Developed ERP platforms (Minute Infinity, Alpha Traders, Hatchery) using MERN stack with GST calculations, inventory control, accounting modules, and Tally-like reporting and built comprehensive platform using Next.js with Stripe payment gateway and admin dashboard',
    ],
  },
  {
    title: 'Business and Corporate Websites',
    highlights: [
      'Created modern websites (Hills and Cruise, Minute, Preethy Boutique) using Next.js and React, integrating Framer Motion animations, 3D scroll effects, and SEO optimization',
    ],
  },
  {
    title: 'Billing Software',
    highlights: [
      'Created billing application using Next.js and MERN stack for generating invoices and product management',
    ],
  },
];

const SKILLS = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'ES6', 'HTML', 'CSS', 'SQL'],
  },
  {
    category: 'Technologies',
    items: ['MySQL', 'MongoDB', 'Express.js', 'React', 'Redux', 'Node.js', 'Next.js'],
  },
  {
    category: 'Tools',
    items: ['Bootstrap', 'Tailwind CSS', 'Stripe', 'GitHub', 'Figma', 'Framer Motion'],
  },
];

function SectionHeader({ id, index, title }) {
  return (
    <div className={styles.sectionHeader}>
      <Text className={styles.sectionIndex} size="s">
        {index}
      </Text>
      <Divider notchWidth="48px" notchHeight="6px" className={styles.sectionDivider} />
      <Heading as="h2" level={4} id={id} className={styles.sectionTitle}>
        {title}
      </Heading>
    </div>
  );
}

export function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <article className={styles.resume}>
      <Section className={styles.content}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.identity}>
              <Text className={styles.eyebrow} size="s">
                <DecoderText text="Curriculum Vitae" />
              </Text>
              <Heading className={styles.name} level={2} as="h1">
                {config.name}
              </Heading>
              <Text className={styles.role} size="xl" as="p">
                {config.role}
              </Text>
            </div>
            <div className={styles.actions}>
              <Button
                secondary
                iconHoverShift
                icon="chevron-right"
                onClick={handlePrint}
                type="button"
              >
                Print / Save PDF
              </Button>
              <Button icon="send" href="/contact">
                Get in touch
              </Button>
            </div>
          </div>

          <div className={styles.contactBar}>
            <a href={`tel:${config.phone.replace(/\s+/g, '')}`} className={styles.contactItem}>
              {config.phone}
            </a>
            <a href={`mailto:${config.email}`} className={styles.contactItem}>
              {config.email}
            </a>
            <Link
              href={`https://github.com/${config.github}`}
              className={styles.contactLink}
            >
              <Icon icon="github" size={16} />
              GitHub
            </Link>
            <Link
              href={`https://www.linkedin.com/${config.linkedin}`}
              className={styles.contactLink}
            >
              <Icon icon="link" size={16} />
              LinkedIn
            </Link>
            <Text className={styles.contactText} size="s" secondary>
              Trivandrum
            </Text>
          </div>
          <Divider notchWidth="80px" notchHeight="8px" className={styles.headerDivider} />
        </header>

        <div className={styles.sections}>
          <section
            className={styles.block}
            style={cssProps({ delay: '150ms' })}
            aria-labelledby="resume-summary"
          >
            <SectionHeader id="resume-summary" index="01" title="Summary" />
            <div className={styles.blockBody}>
              <Text className={styles.summaryText} size="l" as="p">
                As a passionate MERN stack developer with a strong problem-solving mindset,
                I am motivated to advance and broaden my skill set through challenging
                projects. I constantly seek opportunities to expand my knowledge and share
                my ambitions and values.
              </Text>
            </div>
          </section>

          <section
            className={styles.block}
            style={cssProps({ delay: '250ms' })}
            aria-labelledby="resume-experience"
          >
            <SectionHeader id="resume-experience" index="02" title="Experience" />
            <div className={styles.blockBody}>
              <div className={styles.entries}>
                {EXPERIENCES.map(exp => (
                  <div className={styles.entry} key={exp.company}>
                    <div className={styles.entryHeader}>
                      <div>
                        <Heading as="h3" level={5} className={styles.entryTitle}>
                          {exp.company}
                        </Heading>
                        <Text className={styles.entrySubtitle} size="m" secondary as="p">
                          {exp.role}
                        </Text>
                      </div>
                      <div className={styles.entryMeta}>
                        <Text className={styles.entryPeriod} size="s">
                          {exp.period}
                        </Text>
                        <Text className={styles.entryLocation} size="s" secondary>
                          {exp.location}
                        </Text>
                      </div>
                    </div>
                    <List className={styles.list}>
                      {exp.highlights.map(item => (
                        <ListItem key={item}>{item}</ListItem>
                      ))}
                    </List>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className={styles.block}
            style={cssProps({ delay: '350ms' })}
            aria-labelledby="resume-projects"
          >
            <SectionHeader id="resume-projects" index="03" title="Projects" />
            <div className={styles.blockBody}>
              <div className={styles.projectGrid}>
                {PROJECTS.map(project => (
                  <div className={styles.projectCard} key={project.title}>
                    <Heading as="h3" level={5} className={styles.entryTitle}>
                      {project.title}
                    </Heading>
                    <List className={styles.list}>
                      {project.highlights.map(item => (
                        <ListItem key={item}>{item}</ListItem>
                      ))}
                    </List>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className={styles.block}
            style={cssProps({ delay: '450ms' })}
            aria-labelledby="resume-education"
          >
            <SectionHeader id="resume-education" index="04" title="Education" />
            <div className={styles.blockBody}>
              <div className={styles.entry}>
                <div className={styles.entryHeader}>
                  <div>
                    <Heading as="h3" level={5} className={styles.entryTitle}>
                      Christian College, Kattakada
                    </Heading>
                    <Text className={styles.entrySubtitle} size="m" secondary as="p">
                      Bachelor of Science in Physics
                    </Text>
                  </div>
                  <div className={styles.entryMeta}>
                    <Text className={styles.entryPeriod} size="s">
                      Aug. 2019 – May 2022
                    </Text>
                    <Text className={styles.entryLocation} size="s" secondary>
                      Trivandrum
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className={styles.block}
            style={cssProps({ delay: '550ms' })}
            aria-labelledby="resume-skills"
          >
            <SectionHeader id="resume-skills" index="05" title="Skills" />
            <div className={styles.blockBody}>
              <div className={styles.skillsGrid}>
                {SKILLS.map(group => (
                  <div className={styles.skillGroup} key={group.category}>
                    <Text className={styles.skillCategory} size="s">
                      {group.category}
                    </Text>
                    <div className={styles.skillTags}>
                      {group.items.map(skill => (
                        <span className={styles.skillTag} key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </Section>
      <Footer />
    </article>
  );
}
