/**
 * The test double that setup.ts installs as globalThis.IntersectionObserver,
 * with the helpers tests use to drive it.
 */
export type MockIntersectionObserverClass = typeof IntersectionObserver & {
  triggerIntersection(element: Element, isIntersecting: boolean): void
  reset(): void
}

export function getMockIntersectionObserver(): MockIntersectionObserverClass {
  return globalThis.IntersectionObserver as MockIntersectionObserverClass
}
