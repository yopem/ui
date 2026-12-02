export function useEventCallback<Args extends unknown[], Result>(
  getCallback: () => (...args: Args) => Result,
) {
  return (...args: Args) => getCallback()(...args)
}
