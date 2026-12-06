/* EDUC 833 self-check: selfCheck('id', [{q, sub?, opts:[...], a:index, why}], {stack:true}) */
function selfCheck(id, items, opt) {
  opt = opt || {};
  const root = document.getElementById(id);
  const esc = s => { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  function render() {
    let done = 0, right = 0;
    root.innerHTML = '';
    items.forEach((it, i) => {
      const c = document.createElement('div'); c.className = 'sc-item';
      const qid = id + '-q' + i;
      c.innerHTML = `<p class="sc-q" id="${qid}">${i + 1}. ${esc(it.q)}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</p>
        <div class="sc-btns${opt.stack ? ' stack' : ''}" role="group" aria-labelledby="${qid}">
        ${it.opts.map((o, k) => `<button type="button" class="sc-btn" data-k="${k}">${esc(o)}</button>`).join('')}</div>
        <div class="sc-fb" aria-live="polite"></div>`;
      c.querySelectorAll('.sc-btn').forEach(b => b.addEventListener('click', () => {
        const ok = +b.dataset.k === it.a;
        c.querySelectorAll('.sc-btn').forEach(x => x.disabled = true);
        b.classList.add('picked'); c.classList.add('done');
        const fb = c.querySelector('.sc-fb');
        fb.className = 'sc-fb show ' + (ok ? 'right' : 'wrong');
        fb.innerHTML = `<strong>${ok ? 'Yes. ' : 'Not quite. Best answer: ' + esc(it.opts[it.a]) + '. '}</strong>${esc(it.why)}`;
        done++; if (ok) right++;
        if (done === items.length) score.textContent = `You got ${right} of ${items.length}.`;
      }));
      root.appendChild(c);
    });
    const score = document.createElement('p'); score.className = 'sc-score'; score.setAttribute('aria-live', 'polite');
    root.appendChild(score);
    const again = document.createElement('button'); again.type = 'button'; again.className = 'sc-again'; again.textContent = 'Try again';
    again.addEventListener('click', render); root.appendChild(again);
  }
  render();
}
