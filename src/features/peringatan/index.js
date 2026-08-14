import { hitungPeringatanKematian } from '../../lib/peringatanKematian.js';
import { getWeton } from '../../lib/weton.js';
import { cardHtml } from '../../components/card.js';
import { dobFieldHtml, initDobField, readDobField } from '../../components/dobField.js';

const formatTanggalRingkas = (d) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

const formatTanggalLengkap = (d) =>
  d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export function mount(container) {
  container.innerHTML = `
    <h2>Peringatan Kematian</h2>
    <p>Hitung 3, 7, 40, 100 hari, Pendhak, dan Nyewu dari tanggal wafat.</p>
    ${cardHtml(`
      <form id="peringatan-form">
        ${dobFieldHtml('wafat', 'Tanggal Wafat', 'Waktu Wafat')}
        <button type="submit" class="btn">Hitung Peringatan</button>
      </form>
    `)}
    <div id="peringatan-result"></div>
  `;

  const form = container.querySelector('#peringatan-form');
  const resultEl = container.querySelector('#peringatan-result');
  const waktuSelect = container.querySelector('#wafat-time');
  const cleanupDob = initDobField('wafat');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    resultEl.innerHTML = '';

    const dob = readDobField('wafat');
    if (!dob) return;

    const wetonMeninggal = getWeton(dob.wetonDate);
    const waktuLabel = waktuSelect.options[waktuSelect.selectedIndex].text;
    const hasil = hitungPeringatanKematian(dob.wetonDate);

    const rows = hasil
      .map(({ label, tanggal, weton }) => `
        <tr>
          <td>${label}</td>
          <td>${formatTanggalRingkas(tanggal)}</td>
          <td>${weton.hari} ${weton.pasaran}</td>
        </tr>
      `)
      .join('');

    resultEl.innerHTML = cardHtml(`
      <p>Tanggal meninggal: <strong>${formatTanggalLengkap(dob.original)}</strong></p>
      <p>Weton meninggal: <strong>${wetonMeninggal.hari} ${wetonMeninggal.pasaran} (neptu ${wetonMeninggal.neptu})</strong></p>
      <p>Waktu meninggal: <strong>${waktuLabel}</strong></p>
      <table class="tabel">
        <caption>Jadwal peringatan</caption>
        <thead>
          <tr><th>Peringatan</th><th>Tanggal</th><th>Weton</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `, 'result');
  });

  return cleanupDob;
}
