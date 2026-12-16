import type { ReactNode } from 'react';
import type { StoryService } from '#runtime';
import { StoryLayout } from '../story-layout';
import styles from './story-article-view.m.css';

export interface StoryArticleViewProps {
  story: StoryService;
}

export function StoryArticleView({ story }: StoryArticleViewProps): ReactNode {
  const Component = story.getComponent();
  const layout = story.getLayout();

  return (
    <StoryLayout variant={layout}>
      <div data-kind='ArticleView' className={styles.article}>
        <Component />
      </div>
    </StoryLayout>
  );
}
