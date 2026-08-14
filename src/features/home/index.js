import { getWeton, getPasaran } from '../../lib/weton.js';
import { getHijriahTanggal } from '../../lib/hijriah.js';
import { hariNames, neptuHari, neptuPasaran } from '../../lib/data/constants.js';
import { getLiburNasional, getLiburInternasional } from '../../lib/data/hariLibur.js';
import './style.css';

const BULAN_MASEHI = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const HARI_SINGKAT = ['Mg', 'Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb'];

export function mount(container) {
  const today = new Date();
  const wetonHariIni = getWeton(today);

  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let monthMenuOpen = false;
  let yearMenuOpen = false;

  container.innerHTML = `
    <div class="home">
      <div class="home__blob home__blob--top"></div>
      <div class="home__blob home__blob--bottom"></div>
      <div class="home__layout">
        <div class="home__today">
          <span class="home__today-label">Hari ini</span>
          <div class="home__today-row">
            <span class="home__today-hari">${wetonHariIni.hari}</span>
            <span class="home__today-neptu-inline">(${neptuHari[wetonHariIni.hari]})</span>
          </div>
          <div class="home__today-row">
            <span class="home__today-pasaran">${wetonHariIni.pasaran}</span>
            <span class="home__today-neptu-inline">(${neptuPasaran[wetonHariIni.pasaran]})</span>
          </div>
          <span class="home__today-neptu-total">Neptu ${wetonHariIni.neptu}</span>
          <div class="home__rule"></div>
          <span class="home__today-tanggal">${today.getDate()}</span>
          <span class="home__today-bulan">${BULAN_MASEHI[today.getMonth()].toUpperCase()}</span>
          <span class="home__today-tahun">${today.getFullYear()}</span>
        </div>

        <div class="home__divider"></div>

        <div class="home__kalender">
          <span class="home__kalender-label">Kalender</span>

          <div class="kalender__controls">
            <span class="kalender__controls-text">Bulan:</span>
            <div class="kalender__dropdown" id="bulan-dropdown">
              <button type="button" class="kalender__dropdown-btn" id="bulan-btn" aria-expanded="false">
                <span id="bulan-label"></span><span class="chevron">⌄</span>
              </button>
              <div class="kalender__dropdown-list" id="bulan-list" hidden></div>
            </div>

            <button type="button" class="kalender__nav-btn kalender__nav-btn--prev" id="prev-btn" aria-label="Bulan sebelumnya">‹</button>
            <button type="button" class="kalender__nav-btn kalender__nav-btn--next" id="next-btn" aria-label="Bulan berikutnya">›</button>

            <span class="kalender__controls-text" style="margin-left:8px;">Tahun:</span>
            <div class="kalender__tahun-group" id="tahun-dropdown">
              <input type="number" class="kalender__tahun-input" id="tahun-input" />
              <button type="button" class="kalender__tahun-toggle" id="tahun-btn" aria-label="Pilih tahun" aria-expanded="false">
                <span class="chevron">⌄</span>
              </button>
              <div class="kalender__tahun-list" id="tahun-list" hidden></div>
            </div>
          </div>

          <div class="kalender__ranges">
            <span id="jawa-range"></span><span class="kalender__ranges-sep">|</span><span id="hijri-range"></span>
          </div>

          <div class="kalender__grid" id="kalender-daynames"></div>
          <div class="kalender__weeks" id="kalender-weeks"></div>

          <div class="kalender__libur-list" id="libur-list"></div>

          <div class="kalender__legenda">
            <span><span class="dot" style="background:var(--color-terracotta)"></span>Libur Nasional</span>
            <span><span class="dot" style="background:var(--color-gold)"></span>Libur Internasional</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const bulanBtn = container.querySelector('#bulan-btn');
  const bulanLabel = container.querySelector('#bulan-label');
  const bulanList = container.querySelector('#bulan-list');
  const tahunInput = container.querySelector('#tahun-input');
  const tahunBtn = container.querySelector('#tahun-btn');
  const tahunList = container.querySelector('#tahun-list');
  const jawaRangeEl = container.querySelector('#jawa-range');
  const hijriRangeEl = container.querySelector('#hijri-range');
  const dayNamesEl = container.querySelector('#kalender-daynames');
  const weeksEl = container.querySelector('#kalender-weeks');
  const liburListEl = container.querySelector('#libur-list');

  dayNamesEl.innerHTML = hariNames
    .map((h, i) => `<span class="kalender__day-name" style="color:${h === 'Minggu' ? 'var(--color-terracotta)' : 'var(--color-ink)'}">${HARI_SINGKAT[i]}</span>`)
    .join('');

  function closeDropdowns() {
    monthMenuOpen = false;
    yearMenuOpen = false;
    bulanBtn.setAttribute('aria-expanded', 'false');
    tahunBtn.setAttribute('aria-expanded', 'false');
    bulanList.hidden = true;
    tahunList.hidden = true;
  }

  function renderWeeks() {
    bulanLabel.textContent = BULAN_MASEHI[viewMonth];
    tahunInput.value = viewYear;

    const firstDay = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startOffset = firstDay.getDay();

    const h1 = getHijriahTanggal(firstDay);
    const h2 = getHijriahTanggal(new Date(viewYear, viewMonth, daysInMonth));
    jawaRangeEl.textContent = `${h1.day} ${h1.namaBulan} – ${h2.day} ${h2.namaBulan} ${h2.tahunJawa} Jawa`;
    hijriRangeEl.textContent = `${h1.day} ${h1.namaBulanHijriah} – ${h2.day} ${h2.namaBulanHijriah} ${h2.year} Hijriah`;

    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(viewYear, viewMonth, d);
      const pasaran = getPasaran(date);
      const hijriah = getHijriahTanggal(date);
      const isToday = date.toDateString() === today.toDateString();
      const isMinggu = date.getDay() === 0;
      // 1 Sura/1 Muharam selalu ditandai sebagai libur nasional meski tahunnya
      // belum ada di dataset SKB (tahun baru Jawa/Hijriah bisa dihitung sendiri,
      // gak kayak hari raya lain yang butuh keputusan pemerintah tiap tahun)
      const isSura = hijriah.day === 1 && hijriah.month === 1;
      const liburNasional = getLiburNasional(viewYear, viewMonth + 1, d)
        ?? (isSura ? { nama: 'Tahun Baru Jawa / Hijriah (1 Sura)' } : null);
      const liburInternasional = getLiburInternasional(viewMonth + 1, d);
      cells.push({ d, pasaran, hijriah, isToday, isMinggu, liburNasional, liburInternasional });
    }

    const liburBulanIni = cells
      .filter(Boolean)
      .filter((c) => c.liburNasional || c.liburInternasional)
      .map((c) => `<span>${c.d} ${BULAN_MASEHI[viewMonth]} — ${(c.liburNasional ?? c.liburInternasional).nama}</span>`)
      .join('');
    liburListEl.innerHTML = liburBulanIni;

    const rows = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

    weeksEl.innerHTML = rows
      .map((week) => `
        <div class="kalender__grid">
          ${week
            .map((cell) => {
              if (!cell) return '<div class="kalender__cell"></div>';

              const isLibur = cell.liburNasional || cell.liburInternasional;
              let numClass = 'kalender__day-num';
              if (cell.isToday) numClass += ' kalender__day-num--today';
              else if (cell.liburNasional) numClass += ' kalender__day-num--libur-nasional';
              else if (cell.liburInternasional) numClass += ' kalender__day-num--libur-internasional';
              else if (cell.isMinggu) numClass += ' kalender__day-num--minggu';

              const subColor = cell.liburNasional
                ? 'var(--color-terracotta)'
                : cell.liburInternasional
                  ? 'var(--color-gold)'
                  : cell.isMinggu
                    ? 'var(--color-terracotta)'
                    : 'var(--color-ink)';
              const jawaColor = isLibur || cell.isMinggu ? subColor : 'var(--color-graphite)';
              const titleAttr = isLibur ? ` title="${(cell.liburNasional ?? cell.liburInternasional).nama}"` : '';

              return `
                <div class="kalender__cell"${titleAttr}>
                  <div class="kalender__day-wrap">
                    <span class="${numClass}">${cell.d}</span>
                    ${cell.isToday ? '<span class="kalender__today-ring"></span>' : ''}
                  </div>
                  <span class="kalender__cell-pasaran" style="color:${subColor}">${cell.pasaran}</span>
                  <span class="kalender__cell-jawa" style="color:${jawaColor}">${cell.hijriah.day} ${cell.hijriah.namaBulan}</span>
                </div>
              `;
            })
            .join('')}
        </div>
      `)
      .join('');
  }

  function changeMonth(delta) {
    weeksEl.classList.add('is-transitioning');
    setTimeout(() => {
      viewMonth += delta;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      renderWeeks();
      weeksEl.classList.remove('is-transitioning');
    }, 170);
  }

  bulanList.innerHTML = BULAN_MASEHI
    .map((label, i) => `<div class="kalender__dropdown-item" data-month="${i}">${label}</div>`)
    .join('');
  bulanList.querySelectorAll('[data-month]').forEach((item) => {
    item.addEventListener('click', () => {
      viewMonth = Number(item.dataset.month);
      closeDropdowns();
      renderWeeks();
    });
  });

  const yearBase = today.getFullYear();
  const years = [];
  for (let y = yearBase - 5; y <= yearBase + 5; y++) years.push(y);
  tahunList.innerHTML = years.map((y) => `<div class="kalender__dropdown-item" data-year="${y}">${y}</div>`).join('');
  tahunList.querySelectorAll('[data-year]').forEach((item) => {
    item.addEventListener('click', () => {
      viewYear = Number(item.dataset.year);
      closeDropdowns();
      renderWeeks();
    });
  });

  bulanBtn.addEventListener('click', () => {
    const willOpen = !monthMenuOpen;
    closeDropdowns();
    monthMenuOpen = willOpen;
    bulanBtn.setAttribute('aria-expanded', String(willOpen));
    bulanList.hidden = !willOpen;
  });

  tahunBtn.addEventListener('click', () => {
    const willOpen = !yearMenuOpen;
    closeDropdowns();
    yearMenuOpen = willOpen;
    tahunBtn.setAttribute('aria-expanded', String(willOpen));
    tahunList.hidden = !willOpen;
  });

  function onDocumentClick(e) {
    if (!e.target.closest('#bulan-dropdown') && !e.target.closest('#tahun-dropdown')) {
      closeDropdowns();
    }
  }
  document.addEventListener('click', onDocumentClick);

  tahunInput.addEventListener('change', () => {
    const v = parseInt(tahunInput.value, 10);
    if (!Number.isNaN(v)) viewYear = v;
    renderWeeks();
  });
  tahunInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tahunInput.blur();
  });

  container.querySelector('#prev-btn').addEventListener('click', () => changeMonth(-1));
  container.querySelector('#next-btn').addEventListener('click', () => changeMonth(1));

  renderWeeks();

  return () => document.removeEventListener('click', onDocumentClick);
}
