import type { ComponentType } from 'react';
import type { StoryModule } from '#core';

export class StoryService {
  data: StoryModule;

  constructor(data: StoryModule) {
    this.data = data;
  }

  getViewMode(): 'playground' | 'article' {
    // выводить story-ui (source-code, Открыть в новой вкладке и тд) или нет
    return this.data.ext.includes('md') ? 'article' : 'playground';
  }

  isMenuItemHidden(): boolean {
    return this.data.meta?.menuHidden ?? this.data.metaJson?.menuHidden ?? false;
  }

  getTitle(): string | undefined {
    return this.data.meta?.title ?? this.data.metaJson?.title;
  }

  getCategory(): string | undefined {
    return this.data.meta?.category ?? this.data.metaJson?.category;
  }

  getDefaultBackground(): string | undefined {
    return (
      this.data.meta?.parameters?.backgrounds?.default ??
      this.data.metaJson?.parameters?.backgrounds?.default
    );
  }

  getLayout(): 'padded' | 'fullscreen' | 'reading' {
    const defined = this.data.meta?.parameters?.layout ?? this.data.metaJson?.parameters?.layout;

    if (defined) {
      return defined;
    }

    return this.getViewMode() === 'article' ? 'reading' : 'padded';
  }

  isAsideEnabled(): boolean {
    return (
      this.data.meta?.parameters?.asideEnabled ??
      this.data.metaJson?.parameters?.asideEnabled ??
      true
    );
  }

  isSourcesEnabled(): boolean {
    return (
      Boolean(this.data?.meta?.parameters?.sources ?? true) ||
      Boolean(this.data?.metaJson?.parameters?.sources ?? true)
    );
  }

  getComponent(): ComponentType {
    return this.data.default as ComponentType;
  }
}
