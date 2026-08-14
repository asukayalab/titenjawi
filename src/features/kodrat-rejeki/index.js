import { getWeton } from '../../lib/weton.js';
import { usiaPadaTahun, lookupRejekiPersonal, getTabelRejeki } from '../../lib/rejeki.js';
import { cardHtml } from '../../components/card.js';
import { dobFieldHtml, initDobField, readDobField } from '../../components/dobField.js';

export function mount(container) {
  container.innerHTML = `
    <h2>Kodrat &amp; Rejeki</h2>
    <p>Mode Personal — cek siklus rejeki 6 tahunan berdasarkan weton kelahiran.</p>
    ${cardHtml(`
      <form id="rejeki-form">
        ${dobFieldHtml('rejeki')}
        <div class="field">
          <label for="rejeki-tahun">Tahun yang dicek</label>
          <input type="number" id="rejeki-tahun" min="1900" max="2100" placeholder="cth. ${new Date().getFullYear()}" />
        </div>
        <div class="field">
          <label for="rejeki-usia">atau Usia yang dicek</label>
          <input type="number" id="rejeki-usia" min="0" max="150" placeholder="cth. 30" />
        </div>
        <button type="submit" class="btn">Cek Rejeki</button>
      </form>
      <p id="rejeki-error" style="color:#b3452c;"></p>
    `)}
    <div id="rejeki-result"></div>
  `;

  const form = container.querySelector('#rejeki-form');
  const errorEl = container.querySelector('#rejeki-error');
  const resultEl = container.querySelector('#rejeki-result');
  const tahunEl = container.querySelector('#rejeki-tahun');
  const usiaEl = container.querySelector('#rejeki-usia');
  const cleanupDob = initDobField('rejeki');

  function tahunLahir() {
    return readDobField('rejeki')?.original.getFullYear();
  }

  tahunEl.addEventListener('input', () => {
    const lahir = tahunLahir();
    if (lahir && tahunEl.value) usiaEl.value = Number(tahunEl.value) - lahir;
  });

  usiaEl.addEventListener('input', () => {
    const lahir = tahunLahir();
    if (lahir && usiaEl.value) tahunEl.value = lahir + Number(usiaEl.value);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    resultEl.innerHTML = '';

    const dob = readDobField('rejeki');
    if (!dob) return;

    const tahunCek = tahunEl.value ? Number(tahunEl.value) : new Date().getFullYear();

    if (tahunCek < dob.original.getFullYear()) {
      errorEl.textContent = 'Tahun cek tidak boleh sebelum tahun lahir.';
      return;
    }

    const weton = getWeton(dob.wetonDate);
    const usia = usiaPadaTahun(dob.original, tahunCek);
    const hasil = lookupRejekiPersonal(weton, usia);

    if (!hasil) {
      errorEl.textContent = `Database rejeki untuk weton ${weton.hari} ${weton.pasaran} belum tersedia.`;
      return;
    }

    resultEl.innerHTML = cardHtml(`
      <h3>${weton.hari} ${weton.pasaran} <small>(neptu ${hasil.neptu})</small></h3>
      <p>Pancasuda (sisa ${hasil.pancasuda.sisa}): <strong>${hasil.pancasuda.nama}</strong></p>
      <p>Usia pada tahun ${tahunCek}: <strong>${usia} tahun</strong></p>
      <p>Angka rejeki (periode ke-${hasil.index + 1}): <strong>${hasil.nilai}</strong></p>
    `, 'result') + cardHtml(renderTabelRejeki(weton, hasil.index), 'tabel');
  });

  return cleanupDob;
}

function renderTabelRejeki(weton, indexAktif) {
  const tabel = getTabelRejeki(weton);
  const rows = tabel
    .map(({ index, usiaAwal, usiaAkhir, nilai }) => {
      const label = usiaAkhir === null ? `${usiaAwal}+ tahun` : `${usiaAwal}–${usiaAkhir} tahun`;
      const activeClass = index === indexAktif ? ' class="is-current"' : '';
      return `<tr${activeClass}><td>${label}</td><td>${nilai}</td></tr>`;
    })
    .join('');

  return `
    <table class="tabel">
      <caption>Angka rejeki sepanjang usia — ${weton.hari} ${weton.pasaran}</caption>
      <thead>
        <tr><th>Rentang Usia</th><th>Angka</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}
