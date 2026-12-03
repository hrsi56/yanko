const board = document.querySelector('#board');
const waiting = document.querySelector('#waiting');
const fullscreenButton = document.querySelector('#fullscreen');
const dashboardOrigin = 'https://dashboard.ar1966.workers.dev';
const activationFlag = 'yanko-viewer-enabled';

function showBoard(source) {
  board.src = source;
  board.hidden = false;
  waiting.hidden = true;
  fullscreenButton.hidden = !document.fullscreenEnabled;
}

function openViewingLink() {
  const viewingLink = location.hash.slice(1);
  if (!viewingLink) {
    try {
      if (localStorage.getItem(activationFlag) === '1') showBoard(dashboardOrigin);
    } catch {
      // A private or restricted browser can still open a viewing link directly.
    }
    return;
  }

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
  showBoard(destination.href);

  try {
    // The dashboard stores its own key in its origin. This flag only reopens the frame.
    localStorage.setItem(activationFlag, '1');
  } catch {
    // The current viewing session works even when the browser cannot remember it.
  }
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
