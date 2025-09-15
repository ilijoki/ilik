// Safe animation utilities to prevent DOM manipulation errors

export const safeAddClass = (
  element: Element | null,
  className: string,
): void => {
  try {
    if (
      element &&
      element instanceof HTMLElement &&
      !element.classList.contains(className)
    ) {
      element.classList.add(className);
    }
  } catch (error) {
    console.warn("Error adding class:", error);
  }
};

export const safeRemoveClass = (
  element: Element | null,
  className: string,
): void => {
  try {
    if (
      element &&
      element instanceof HTMLElement &&
      element.classList.contains(className)
    ) {
      element.classList.remove(className);
    }
  } catch (error) {
    console.warn("Error removing class:", error);
  }
};

export const safeSetAttribute = (
  element: Element | null,
  name: string,
  value: string,
): void => {
  try {
    if (element && element instanceof HTMLElement) {
      element.setAttribute(name, value);
    }
  } catch (error) {
    console.warn("Error setting attribute:", error);
  }
};

export const safeGetAttribute = (
  element: Element | null,
  name: string,
): string | null => {
  try {
    if (element && element instanceof HTMLElement) {
      return element.getAttribute(name);
    }
  } catch (error) {
    console.warn("Error getting attribute:", error);
  }
  return null;
};

export const createSafeIntersectionObserver = (
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit,
): {
  observer: IntersectionObserver | null;
  observeElement: (element: Element) => void;
  cleanup: () => void;
} => {
  let observer: IntersectionObserver | null = null;
  const observedElements = new Set<Element>();

  try {
    observer = new IntersectionObserver(callback, options);
  } catch (error) {
    console.warn("Failed to create IntersectionObserver:", error);
    return {
      observer: null,
      observeElement: () => {},
      cleanup: () => {},
    };
  }

  const observeElement = (element: Element) => {
    try {
      if (observer && element instanceof HTMLElement) {
        observer.observe(element);
        observedElements.add(element);
      }
    } catch (error) {
      console.warn("Error observing element:", error);
    }
  };

  const cleanup = () => {
    try {
      if (observer) {
        observedElements.forEach((element) => {
          try {
            observer!.unobserve(element);
          } catch (error) {
            console.warn("Error unobserving element:", error);
          }
        });
        observer.disconnect();
        observedElements.clear();
      }
    } catch (error) {
      console.warn("Error during cleanup:", error);
    }
  };

  return { observer, observeElement, cleanup };
};
