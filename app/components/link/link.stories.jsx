import { Link } from '~/components/link';
import config from '~/config.json';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Link',
};

export const Default = () => (
  <StoryContainer style={{ fontSize: 18 }}>
    <Link href={config.url}>Primary link</Link>
    <Link secondary href={config.url}>
      Secondary link
    </Link>
  </StoryContainer>
);
