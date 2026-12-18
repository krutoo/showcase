import type { StoryModule } from '#core';

export interface MenuNode {
  type: string;
  menuPriority?: number;
  menuHidden?: boolean;
}

export interface StoryMenuNode extends MenuNode {
  type: 'story';
  title: string;
  category?: string;
  story: StoryModule;
}

export interface GroupMenuNode extends MenuNode {
  type: 'group';
  title: string;
  items: AnyMenuNode[];
  story?: StoryModule;
}

export type AnyMenuNode = StoryMenuNode | GroupMenuNode;
