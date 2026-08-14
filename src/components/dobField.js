const BULAN_MASEHI = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const HARI_SINGKAT = ['Mg', 'Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb'];
const TAHUN_MULAI = 1900;

function pad2(n) {
  return String(n).padStart(2, '0');
}

// Field grup tanggal (custom date picker bertema) + waktu (sebelum/sesudah 18:00)
export function dobFieldHtml(idPrefix, labelTanggal = 'Tanggal Lahir', labelWaktu = 'Waktu Lahir') {
  return `
    <div class="field">
      <label for="${idPrefix}-date-btn">${labelTanggal}</label>
      <div class="datepicker" id="${idPrefix}-datepicker">
        <button type="button" class="datepicker__toggle" id="${idPrefix}-date-btn" aria-haspopup="true" aria-expanded="false">
          <span class="datepicker__value" id="${idPrefix}-date-value">Pilih tanggal</span>
          <span class="datepicker__icon" aria-hidden="true">▾</span>
        </button>
        <input type="hidden" id="${idPrefix}-date" required />
        <div class="datepicker__panel" id="${idPrefix}-date-panel" hidden>
          <div class="datepicker__panel-controls">
            <select class="datepicker__month-select" id="${idPrefix}-date-month"></select>
            <div class="datepicker__year-group" id="${idPrefix}-year-group">
              <input type="number" class="datepicker__year-input" id="${idPrefix}-date-year" />
              <button type="button" class="datepicker__year-toggle" id="${idPrefix}-year-toggle" aria-label="Pilih tahun" aria-expanded="false">
                <span class="chevron">▾</span>
              </button>
              <div class="datepicker__year-list" id="${idPrefix}-year-list" hidden></div>
            </div>
            <button type="button" class="datepicker__ok" id="${idPrefix}-date-ok" disabled>OK</button>
          </div>
          <div class="datepicker__weekdays">
            ${HARI_SINGKAT.map((h) => `<span>${h}</span>`).join('')}
          </div>
          <div class="datepicker__days" id="${idPrefix}-date-days"></div>
        </div>
      </div>
    </div>
    <div class="field">
      <label for="${idPrefix}-time">${labelWaktu}</label>
      <select id="${idPrefix}-time">
        <option value="before18">Sebelum jam 18:00</option>
        <option value="after18">Jam 18:00 atau sesudahnya</option>
      </select>
    </div>
  `;
}

// Pasang interaksi date picker — WAJIB dipanggil sekali setelah dobFieldHtml() di-inject ke DOM
export function initDobField(idPrefix) {
  const toggle = document.getElementById(`${idPrefix}-date-btn`);
  const valueEl = document.getElementById(`${idPrefix}-date-value`);
  const hidden = document.getElementById(`${idPrefix}-date`);
  const panel = document.getElementById(`${idPrefix}-date-panel`);
  const monthSelect = document.getElementById(`${idPrefix}-date-month`);
  const yearInput = document.getElementById(`${idPrefix}-date-year`);
  const yearToggle = document.getElementById(`${idPrefix}-year-toggle`);
  const yearList = document.getElementById(`${idPrefix}-year-list`);
  const daysEl = document.getElementById(`${idPrefix}-date-days`);
  const okBtn = document.getElementById(`${idPrefix}-date-ok`);

  monthSelect.innerHTML = BULAN_MASEHI.map((b, i) => `<option value="${i}">${b}</option>`).join('');

  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let confirmed = null; // { year, month, day } — sudah dikonfirmasi lewat OK
  let pending = null; // { year, month, day } — baru diklik, belum di-OK

  const years = [];
  for (let y = today.getFullYear(); y >= TAHUN_MULAI; y--) years.push(y);
  yearList.innerHTML = years.map((y) => `<div class="datepicker__year-item" data-year="${y}">${y}</div>`).join('');
  yearList.querySelectorAll('[data-year]').forEach((item) => {
    item.addEventListener('click', () => {
      viewYear = Number(item.dataset.year);
      closeYearList();
      renderDays();
    });
  });

  function openYearList() {
    yearList.hidden = false;
    yearToggle.setAttribute('aria-expanded', 'true');
  }

  function closeYearList() {
    yearList.hidden = true;
    yearToggle.setAttribute('aria-expanded', 'false');
  }

  function open() {
    pending = confirmed;
    if (confirmed) {
      viewYear = confirmed.year;
      viewMonth = confirmed.month;
    }
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    renderDays();
  }

  function close() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    closeYearList();
  }

  function renderDays() {
    monthSelect.value = String(viewMonth);
    yearInput.value = viewYear;
    okBtn.disabled = !pending;

    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push('<span class="datepicker__day datepicker__day--empty"></span>');
    for (let d = 1; d <= daysInMonth; d++) {
      const isPending = pending && pending.year === viewYear && pending.month === viewMonth && pending.day === d;
      const isToday = viewYear === today.getFullYear() && viewMonth === today.getMonth() && d === today.getDate();
      const classes = ['datepicker__day'];
      if (isPending) classes.push('datepicker__day--selected');
      else if (isToday) classes.push('datepicker__day--today');
      cells.push(`<button type="button" class="${classes.join(' ')}" data-day="${d}">${d}</button>`);
    }
    daysEl.innerHTML = cells.join('');

    daysEl.querySelectorAll('[data-day]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        // stopPropagation WAJIB: renderDays() di bawah ganti innerHTML daysEl,
        // jadi tombol yang diklik ini kehapus dari DOM sebelum event-nya
        // sempet bubble ke document — closest() di onDocumentClick jadi gagal
        // nemuin container & nutup panel ini sebelum sempet klik OK.
        e.stopPropagation();
        const day = Number(btn.dataset.day);
        pending = { year: viewYear, month: viewMonth, day };
        renderDays();
      });
    });
  }

  function commit() {
    if (!pending) return;
    confirmed = pending;
    hidden.value = `${confirmed.year}-${pad2(confirmed.month + 1)}-${pad2(confirmed.day)}`;
    hidden.dispatchEvent(new Event('change', { bubbles: true }));
    valueEl.textContent = `${pad2(confirmed.day)}/${pad2(confirmed.month + 1)}/${confirmed.year}`;
    valueEl.classList.add('has-value');
    close();
  }

  toggle.addEventListener('click', () => {
    if (panel.hidden) open();
    else close();
  });

  okBtn.addEventListener('click', commit);

  monthSelect.addEventListener('change', () => {
    viewMonth = Number(monthSelect.value);
    renderDays();
  });

  yearToggle.addEventListener('click', () => {
    if (yearList.hidden) openYearList();
    else closeYearList();
  });

  // Enter di input tahun cuma pindah tampilan kalender, bukan nutup panel atau submit form
  yearInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = parseInt(yearInput.value, 10);
      if (!Number.isNaN(v)) viewYear = v;
      renderDays();
    }
  });

  yearInput.addEventListener('change', () => {
    const v = parseInt(yearInput.value, 10);
    if (!Number.isNaN(v)) viewYear = v;
    renderDays();
  });

  // Fokus ke input tahun (mau ketik manual) harus nutup dropdown list-nya
  yearInput.addEventListener('focus', closeYearList);

  function onDocumentClick(e) {
    if (!e.target.closest(`#${idPrefix}-year-group`)) closeYearList();
    if (!e.target.closest(`#${idPrefix}-datepicker`)) close();
  }
  document.addEventListener('click', onDocumentClick);

  return () => document.removeEventListener('click', onDocumentClick);
}

// Mengembalikan Date asli & Date weton (mundur/maju sesuai aturan sebelum/sesudah 18:00)
export function readDobField(idPrefix) {
  const dateValue = document.getElementById(`${idPrefix}-date`).value;
  const timeValue = document.getElementById(`${idPrefix}-time`).value;
  if (!dateValue) return null;

  const [year, month, day] = dateValue.split('-').map(Number);
  const original = new Date(year, month - 1, day);

  const wetonDate = new Date(original);
  if (timeValue === 'after18') {
    wetonDate.setDate(wetonDate.getDate() + 1);
  }

  return { original, wetonDate };
}
