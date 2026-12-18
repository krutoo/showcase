import { type FC, type MouseEvent, useContext, useState } from 'react';
import classNames from 'classnames';
import type { StoryService } from '#runtime';
import { Link } from '#showcase/components/link';
import { Plate, PlateBody, PlateHeader } from '#showcase/components/plate';
import { StoryArticleView } from '#showcase/components/story-article-view';
import { StorySources } from '#showcase/components/story-sources';
import { ShowcaseContext } from '#showcase/stories';
import styles from './story-viewer.m.css';

export interface StoryViewerProps {
  story: StoryService;
}

// @todo rename to StoryView
export const StoryViewer: FC<StoryViewerProps> = ({ story }) => {
  const { config } = useContext(ShowcaseContext);
  const { routing } = config;
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const sandboxUrl = routing.getStorySandboxUrl(story.data);
  const viewMode = story.getViewMode();
  const sourcesEnabled = story.isSourcesEnabled();

  if (viewMode === 'article') {
    return <StoryArticleView story={story} />;
  }

  const handleToggleSource = (event: MouseEvent) => {
    event.preventDefault();
    setSourcesOpen(a => !a);
  };

  return (
    <div className={styles.root}>
      <Plate className={classNames(styles.main, sourcesEnabled && sourcesOpen && styles.detailed)}>
        <PlateHeader>
          <div className={styles.controls}>
            <Link variant='subtle' href={sandboxUrl} target='_blank'>
              Open in new tab
            </Link>

            {sourcesEnabled && (
              <Link variant='subtle' href='#' onClick={handleToggleSource}>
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
};
