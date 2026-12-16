import { type ReactNode, useContext, useState } from 'react';
import classNames from 'classnames';
import type { StoryService } from '#runtime';
import { ShowcaseContext } from '../../context/showcase';
import { Link } from '../link';
import { Plate, PlateBody, PlateHeader } from '../plate';
import { StoryArticleView } from '../story-article-view';
import { StorySources } from '../story-sources';
import styles from './story-viewer.m.css';

export interface StoryViewerProps {
  story: StoryService;
}

export function StoryViewer({ story }: StoryViewerProps): ReactNode {
  const { config } = useContext(ShowcaseContext);
  const { routing } = config;
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const sandboxUrl = routing.getStorySandboxUrl(story.data);
  const viewMode = story.getViewMode();
  const sourcesEnabled = story.isSourcesEnabled();

  if (viewMode === 'article') {
    return <StoryArticleView story={story} />;
  }

  return (
    <div className={styles.root}>
      <Plate className={classNames(styles.main, sourcesEnabled && sourcesOpen && styles.detailed)}>
        <PlateHeader>
          <div className={styles.controls}>
            <Link href={sandboxUrl} target='_blank'>
              Open in new tab
            </Link>

            {sourcesEnabled && (
              <Link
                href='#'
                onClick={event => {
                  event.preventDefault();
                  setSourcesOpen(a => !a);
                }}
              >
                {sourcesOpen ? 'Hide source' : 'Show source'}
              </Link>
            )}
          </div>
        </PlateHeader>

        <PlateBody className={styles.body} padding='unset'>
          <iframe
            // ВАЖНО: key нужен чтобы iframe не вызывал popstate у родительского документа
            key={story.data.pathname}
            className={styles.iframe}
            src={sandboxUrl}
          />
        </PlateBody>
      </Plate>

      {story && sourcesEnabled && sourcesOpen && (
        <StorySources className={styles.storySources} story={story.data} />
      )}
    </div>
  );
}
