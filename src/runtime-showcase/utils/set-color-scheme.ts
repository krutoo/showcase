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
  const attrName = 'data-color-scheme';

  if (scheme) {
    target.setAttribute(attrName, scheme);
  }

  if (className) {
    target.classList.add(className);
  }

  return () => {
    if (scheme) {
      target.removeAttribute(attrName);
    }

    if (className) {
      target.classList.remove(className);
    }
  };
}
