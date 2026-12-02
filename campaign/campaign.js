(() => {
  const choices = document.querySelector('.choices');
  const question = document.querySelector('#question');
  const result = document.querySelector('#result');
  const answer = document.querySelector('#answer');
  const feedback = document.querySelector('#feedback');
  const replay = document.querySelector('#replay');
  const share = document.querySelector('#copy-challenge');
  const status = document.querySelector('#share-status');
  const address = document.querySelector('#share-address');
  const campaignURL = document.querySelector('link[rel="canonical"]').href;
  let lastChoice;

  choices.hidden = false;
  choices.addEventListener('click', (event) => {
    const choice = event.target.closest('button[data-seat]');
    if (!choice) return;
    lastChoice = choice;
    const pickedWindow = choice.dataset.seat === 'window';
    answer.textContent = pickedWindow ? 'Yes. Window seat.' : 'Give it to the window seat.';
    feedback.textContent = pickedWindow
      ? 'That Mac would run out 29 minutes before arrival. The aisle seat can finish the ride with 45 minutes to spare.'
      : 'The aisle seat can finish with 45 minutes to spare. The window seat would run out 29 minutes before arrival.';
    question.hidden = true;
    result.hidden = false;
    answer.focus({ preventScroll: true });
    if (answer.getBoundingClientRect().top < 0) answer.scrollIntoView({ block: 'start' });
  });
  replay.addEventListener('click', () => {
    result.hidden = true;
    question.hidden = false;
    status.textContent = '';
    address.hidden = true;
    lastChoice.focus();
  });
  share.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(campaignURL);
      status.textContent = 'Challenge link copied.';
    } catch {
      address.value = campaignURL;
      address.hidden = false;
      address.focus();
      address.select();
      status.textContent = 'Copy the selected link to share the challenge.';
    }
  });
})();
