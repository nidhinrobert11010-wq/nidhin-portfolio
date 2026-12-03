import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Fragment, Suspense, lazy, useState } from 'react';
import { useHydrated } from '~/hooks/useHydrated';
import config from '~/config.json';
import katakana from './katakana.svg';
import styles from './profile.module.css';

const TechStackScene = lazy(() =>
  import('./tech-stack-scene').then(module => ({ default: module.TechStackScene }))
);

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I&apos;m {config.name.split(' ')[0]}, a passionate MERN stack developer based in{' '}
      {config.location}. I currently work as a Full Stack Developer at{' '}
      <Link href="/contact">Minute Designs</Link> in Kochi, building responsive web
      applications with Next.js, React, Node.js, and MongoDB. If you&apos;re interested in
      the tools and technologies I use, check out my <Link href="/uses">uses page</Link>.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Previously, I interned at Stackup Learning Hub where I gained hands-on experience
      with the MERN stack. I hold a B.Sc. in Physics from Christian College, Kattakada.
      I&apos;m always open to hearing about new projects — feel free to{' '}
      <Link href="/contact">drop me a line</Link>.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const isHydrated = useHydrated();
  const titleId = `${id}-title`;
  const sectionVisible = visible || focused;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={sectionVisible} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                Send me a message
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About me
                </div>
              </div>
              <div className={styles.visualization}>
                <VisuallyHidden>
                  Interactive tech stack carousel featuring React, Next.js, Node.js,
                  MongoDB, TypeScript, Express, and Tailwind CSS
                </VisuallyHidden>
                {isHydrated && (
                  <Suspense>
                    <TechStackScene visible={visible} />
                  </Suspense>
                )}
                <svg className={styles.svg} data-visible={visible} viewBox="0 0 136 766">
                  <use href={`${katakana}#katakana-profile`} />
                </svg>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
