// Runs in the browser before the app starts hydrating.
export function onRouterTransitionStart(url: string, navigationType: 'push' | 'replace' | 'traverse') {
  console.log(`[client] navigating (${navigationType}) to ${url}`);
}
