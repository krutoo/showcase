import { CodeBlock } from '@krutoo/showcase/integrations-shiki';
import { filterValidStories } from '@krutoo/showcase/runtime';
import {
  ComponentRegistryContext,
  DefaultComponents,
  PathnameRouting,
  ShowcaseApp,
} from '@krutoo/showcase/runtime-showcase';
import type { Router } from '@krutoo/utils/router';
import { MDXProvider } from '@mdx-js/react';
import foundStories from '#found-stories';
import { withPublicPath } from '../../utils';
import '@krutoo/showcase/showcase.css';

const MdxComponents = {
  pre: CodeBlock,
};

const ShowcaseComponents = {
  ...DefaultComponents,
  CodeBlock,
};

export function App({ router }: { router?: Router }) {
  return (
    <MDXProvider components={MdxComponents}>
      <ComponentRegistryContext value={ShowcaseComponents}>
        <ShowcaseApp
          stories={filterValidStories(foundStories).validStories}
          title='@krutoo/showcase'
          logoSrc={{
            light: withPublicPath('public/logo.svg'),
            dark: withPublicPath('public/logo.dark.svg'),
          }}
          storySearch
          colorSchemes={{
            enabled: true,
            attributeTarget: 'documentElement',
          }}
          defaultStory={{
            pathname: '/main',
          }}
          headerLinks={[
            {
              name: 'GitHub',
              href: 'https://github.com/krutoo/showcase',
            },
            {
              name: 'NPM',
              href: 'https://www.npmjs.com/package/@krutoo/showcase',
            },
          ]}
          router={router}
          routing={new PathnameRouting({ publicPath: import.meta.env.PUBLIC_PATH })}
        />
      </ComponentRegistryContext>
    </MDXProvider>
  );
}
