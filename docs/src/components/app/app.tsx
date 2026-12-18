import type { FC } from 'react';
import { ComponentsProvider, Link, PathnameRouting, ShowcaseApp } from '@krutoo/showcase';
import {
  CodeBlock,
  CodeBlockContext,
  getDefaultHighlighter,
  getDefaultTheme,
} from '@krutoo/showcase/integrations-shiki';
import { filterValidStories } from '@krutoo/showcase/runtime';
import type { Router } from '@krutoo/utils/router';
import { MDXProvider } from '@mdx-js/react';
import foundStories from '#found-stories';
import { withPublicPath } from '../../utils';
import '@krutoo/showcase/styles.css';

const mdxComponents = {
  a: Link,
  pre: CodeBlock,
};

const showcaseComponents = {
  CodeBlock,
};

const codeBlockContext = {
  highlighter: await getDefaultHighlighter(),
  theme: getDefaultTheme(),
};

export const App: FC<{ router?: Router }> = ({ router }) => {
  return (
    <MDXProvider components={mdxComponents}>
      <ComponentsProvider components={showcaseComponents}>
        <CodeBlockContext value={codeBlockContext}>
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
        </CodeBlockContext>
      </ComponentsProvider>
    </MDXProvider>
  );
};
