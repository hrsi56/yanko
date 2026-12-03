const board = document.querySelector('#board');
const waiting = document.querySelector('#waiting');
const fullscreenButton = document.querySelector('#fullscreen');
const dashboardOrigin = 'https://dashboard.ar1966.workers.dev';

function openViewingLink() {
  const viewingLink = location.hash.slice(1);
  if (!viewingLink) return;

  // The fragment stays in the browser and is never part of the GitHub Pages request.
  history.replaceState(null, '', location.pathname + location.search);

  let source;
  try {
    source = new URL(viewingLink);
  } catch {
    return;
  }

  const key = source.searchParams.get('k');
  if (source.origin !== dashboardOrigin || source.pathname !== '/' ||
      source.username || source.password || !key?.trim()) return;

  const destination = new URL('/', dashboardOrigin);
  destination.searchParams.set('k', key);
  board.src = destination.href;
  board.hidden = false;
  waiting.hidden = true;
  fullscreenButton.hidden = !document.fullscreenEnabled;
}

openViewingLink();
window.addEventListener('hashchange', openViewingLink);

if (document.fullscreenEnabled) {
  document.addEventListener('fullscreenchange', () => {
    const isFullscreen = Boolean(document.fullscreenElement);
    fullscreenButton.textContent = isFullscreen ? 'יציאה ממסך מלא' : 'מסך מלא';
    fullscreenButton.setAttribute('aria-pressed', String(isFullscreen));
  });

  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn('Could not change fullscreen mode.', error);
    }
  });
}
