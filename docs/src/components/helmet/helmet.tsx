import type { ReactNode } from 'react';

export interface HelmetProps {
  children?: ReactNode;
  headScripts?: string[];
}

export function Helmet({ children, headScripts }: HelmetProps) {
  return (
    <html>
      <head>
        <meta charSet='UTF-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <title>Documentation | @krutoo/showcase</title>
        <meta name='description' content='Simple library for creating documentation websites' />
        {headScripts?.map((content, index) => (
          <script key={index} dangerouslySetInnerHTML={{ __html: content }} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
