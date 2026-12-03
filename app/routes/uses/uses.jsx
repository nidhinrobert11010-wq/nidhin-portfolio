import usesBackgroundPlaceholder from '~/assets/uses-background-placeholder.jpg';
import usesBackground from '~/assets/uses-background.mp4';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Table, TableBody, TableCell, TableHeadCell, TableRow } from '~/components/table';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import styles from './uses.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Uses',
    description: 'Languages, frameworks, and tools I use to build full stack web applications',
  });
};

export const Uses = () => {
  return (
    <>
      <ProjectContainer className={styles.uses}>
        <ProjectBackground
          src={usesBackground}
          placeholder={usesBackgroundPlaceholder}
          opacity={0.7}
        />
        <ProjectHeader
          title="Uses"
          description="A list of languages, frameworks, databases, and tools I use to design, build, and ship full stack web applications."
        />
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Languages</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    <Link href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">
                      JavaScript
                    </Link>{' '}
                    and{' '}
                    <Link href="https://www.typescriptlang.org/">TypeScript</Link> for
                    type-safe application logic across the stack.
                  </ListItem>
                  <ListItem>
                    <Link href="https://developer.mozilla.org/en-US/docs/Web/HTML">
                      HTML
                    </Link>
                    ,{' '}
                    <Link href="https://developer.mozilla.org/en-US/docs/Web/CSS">CSS</Link>
                    , and ES6+ for building responsive, accessible interfaces.
                  </ListItem>
                  <ListItem>
                    <Link href="https://www.mysql.com/">SQL</Link> for relational database
                    queries and structured data management.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Technologies</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    <Link href="https://react.dev/">React</Link> and{' '}
                    <Link href="https://nextjs.org/">Next.js</Link> for building
                    high-performance frontends with server-side rendering and routing.
                  </ListItem>
                  <ListItem>
                    <Link href="https://nodejs.org/">Node.js</Link> and{' '}
                    <Link href="https://expressjs.com/">Express.js</Link> for RESTful APIs
                    and backend services.
                  </ListItem>
                  <ListItem>
                    <Link href="https://www.mongodb.com/">MongoDB</Link> and{' '}
                    <Link href="https://www.mysql.com/">MySQL</Link> for data storage,
                    aggregations, and pagination at scale.
                  </ListItem>
                  <ListItem>
                    <Link href="https://redux.js.org/">Redux</Link> for predictable state
                    management in complex React applications.
                  </ListItem>
                  <ListItem>
                    <Link href="https://stripe.com/">Stripe</Link> for secure payment
                    gateway integration in ERP and billing platforms.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow stretch width="m">
              <ProjectSectionHeading>Tools</ProjectSectionHeading>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableHeadCell>Styling</TableHeadCell>
                    <TableCell>Tailwind CSS, Bootstrap</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Animation</TableHeadCell>
                    <TableCell>Framer Motion</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Design</TableHeadCell>
                    <TableCell>Figma</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Version control</TableHeadCell>
                    <TableCell>GitHub</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Editor</TableHeadCell>
                    <TableCell>VS Code</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Runtime</TableHeadCell>
                    <TableCell>Node.js</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
