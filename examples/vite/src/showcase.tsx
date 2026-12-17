import { createRoot } from 'react-dom/client';
import { QueryRouting, ShowcaseApp } from '@krutoo/showcase';
import { filterValidStories } from '@krutoo/showcase/runtime';
import foundStories from '#found-stories';
import './reset.css';
import '@krutoo/showcase/styles.css';

const { validStories } = filterValidStories(foundStories);

createRoot(document.querySelector('#root')!).render(
  <ShowcaseApp
    stories={validStories}
    title='Vite example'
    logoSrc='vite.svg'
    storySearch
    colorSchemes={{ enabled: true }}
    headerLinks={[
      {
        name: 'GitHub',
        href: 'https://github.com/krutoo/showcase/tree/main/examples/rspack',
      },
    ]}
    routing={
      new QueryRouting({
        sandboxPathname: './sandbox/',
      })
    }
  />,
);
