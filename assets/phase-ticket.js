(function () {
  const introLimit = 45;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
  const stamp = value => {
    const date = new Date(value);
    return value && Number.isFinite(date.getTime()) ? escape(date.toLocaleString()) : 'Unavailable';
  };

  function render({name, title, attempts, intro, started, finished, period}) {
    const redo = intro && attempts > introLimit;
    const color = intro ? (redo ? '#f87171' : '#4ade80') : 'inherit';
    const message = !intro ? '' : redo
      ? '<br><strong>Redo required. Start a fresh run and finish in 45 attempts or fewer.</strong>'
      : '<br><strong>Great job! You finished in 45 attempts or fewer.</strong>';
    return `<strong style="display:block;font-size:1.65rem">${escape(name)}</strong>
      <strong style="display:block;font-size:1.25rem">${escape(title)}</strong>
      <strong style="display:block;font-size:1.55rem"><span style="color:${color}">${escape(attempts)}</span> TOTAL ATTEMPTS</strong>
      ${message}<br><small>Period ${escape(period)} · Started ${stamp(started)} · Finished ${stamp(finished)}</small>`;
  }

  window.PhaseTicket = {introLimit, render};
})();
