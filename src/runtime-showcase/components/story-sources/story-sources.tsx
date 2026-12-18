import { type FC, useContext, useEffect, useState } from 'react';
import classNames from 'classnames';
import { type StoryModule } from '#core';
import { ComponentRegistryContext } from '#showcase/component-registry';
import { Plate, PlateBody, PlateHeader } from '#showcase/components/plate';
import styles from './story-sources.m.css';

export interface StorySourcesProps {
  story: StoryModule;
  className?: string;
}

export const StorySources: FC<StorySourcesProps> = ({ story, className }) => {
  const { CodeBlock } = useContext(ComponentRegistryContext);

  const [sourceIndex, setSourceIndex] = useState(-1);
  const [source, setSource] = useState(story.source);

  const lang = (sourceIndex === -1 ? story.ext : story.extraSources[sourceIndex]?.ext)?.replace(
    /^\./,
    '',
  );

  useEffect(() => {
    setSource(story.source);
    setSourceIndex(-1);
  }, [story]);

  return (
    <Plate className={className}>
      <PlateHeader>
        <div className={styles.tabs}>
          <div
            className={classNames(styles.tab, sourceIndex === -1 && styles.active)}
            onClick={() => {
              setSource(story.source);
              setSourceIndex(-1);
            }}
          >
            Source
          </div>
          {story.extraSources?.map((item, index) => (
            <div
              className={classNames(styles.tab, sourceIndex === index && styles.active)}
              key={index}
              onClick={() => {
                setSource(item.source);
                setSourceIndex(index);
              }}
            >
              {item.title}
            </div>
          ))}
        </div>
      </PlateHeader>
      <PlateBody className={styles.source}>
        <CodeBlock lang={lang} background='unset'>
          <code>{source}</code>
        </CodeBlock>
      </PlateBody>
    </Plate>
  );
};
