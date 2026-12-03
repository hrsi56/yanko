const form = document.querySelector('#activation');
const input = document.querySelector('#viewing-link');

input.addEventListener('input', () => input.setCustomValidity(''));

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let link;
  try {
    link = new URL(input.value.trim());
  } catch {
    // Use the same message for malformed URLs and links to unrelated pages.
  }

  if (link?.origin !== 'https://dashboard.ar1966.workers.dev' || link.pathname !== '/' ||
      link.username || link.password || !link.searchParams.get('k')?.trim()) {
    input.setCustomValidity('יש להדביק את הקישור המלא ללוח ההזמנות');
    input.reportValidity();
    return;
  }

  input.value = '';
  location.replace(`./#${link.href}`);
});
