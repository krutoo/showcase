const ATTR_NAME = 'data-color-scheme';

/**
 * Sets color scheme related attributes to given element.
 * @param target Element.
 * @param scheme Color scheme name.
 * @param className CSS class name.
 * @returns Cleanup function.
 */
export function setColorScheme(
  target: HTMLElement,
  scheme: string | undefined,
  className?: string,
): VoidFunction {
  if (scheme) {
    target.setAttribute(ATTR_NAME, scheme);
  }

  if (className) {
    target.classList.add(className);
  }

  return () => {
    if (scheme) {
      target.removeAttribute(ATTR_NAME);
    }

    if (className) {
      target.classList.remove(className);
    }
  };
}
