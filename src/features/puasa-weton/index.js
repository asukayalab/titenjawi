import { getWeton } from '../../lib/weton.js';
import { cariTanggalPuasaWeton } from '../../lib/puasaWeton.js';
import { createGCalLink } from '../../lib/gcal.js';
import { cardHtml } from '../../components/card.js';
import { dobFieldHtml, initDobField, readDobField } from '../../components/dobField.js';

const formatTanggal = (d) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

export function mount(container) {
  container.innerHTML = `
    <h2>Puasa Weton</h2>
    <p>Cari 5 tanggal puasa weton terdekat berdasarkan weton kelahiran.</p>
    ${cardHtml(`
      <form id="puasa-form">
        ${dobFieldHtml('puasa')}
        <button type="submit" class="btn">Cari Tanggal</button>
      </form>
      <p id="puasa-error" style="color:#b3452c;"></p>
    `)}
    <div id="puasa-result"></div>
  `;

  const form = container.querySelector('#puasa-form');
  const errorEl = container.querySelector('#puasa-error');
  const resultEl = container.querySelector('#puasa-result');
  const cleanupDob = initDobField('puasa');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    resultEl.innerHTML = '';

    const dob = readDobField('puasa');
    if (!dob) return;

    const weton = getWeton(dob.wetonDate);
    const tanggalList = cariTanggalPuasaWeton(weton);

    if (tanggalList.length === 0) {
      errorEl.textContent = 'Gagal menemukan tanggal puasa weton dalam 40 hari ke depan.';
      return;
    }

    const rows = tanggalList
      .map((tanggal) => {
        const link = createGCalLink({
          title: `Puasa Weton ${weton.hari} ${weton.pasaran}`,
          date: tanggal,
          details: 'Diingatkan oleh TitenJawi',
        });
        return `
          <tr>
            <td>${formatTanggal(tanggal)}</td>
            <td><a href="${link}" target="_blank" rel="noopener">Google Calendar</a></td>
          </tr>
        `;
      })
      .join('');

    resultEl.innerHTML = cardHtml(`
      <table class="tabel">
        <caption>Weton: ${weton.hari} ${weton.pasaran} (neptu ${weton.neptu})</caption>
        <thead>
          <tr><th>Tanggal</th><th>Simpan</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `, 'result');
  });

  return cleanupDob;
}
