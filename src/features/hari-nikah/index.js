import { getWeton } from '../../lib/weton.js';
import { cariHariBaikPernikahan } from '../../lib/hariNikah.js';
import { cardHtml } from '../../components/card.js';
import { dobFieldHtml, initDobField, readDobField } from '../../components/dobField.js';

export function mount(container) {
  container.innerHTML = `
    <h2>Hari Baik Pernikahan</h2>
    <p>Cek kecocokan neptu pasangan dan rekomendasi hari baik untuk menikah.</p>
    ${cardHtml(`
      <form id="nikah-form">
        <h3>Pria</h3>
        ${dobFieldHtml('pria')}
        <h3>Wanita</h3>
        ${dobFieldHtml('wanita')}
        <button type="submit" class="btn">Cari Hari Baik</button>
      </form>
      <p id="nikah-error" style="color:#b3452c;"></p>
    `)}
    <div id="nikah-result"></div>
  `;

  const form = container.querySelector('#nikah-form');
  const errorEl = container.querySelector('#nikah-error');
  const resultEl = container.querySelector('#nikah-result');
  const cleanupPria = initDobField('pria');
  const cleanupWanita = initDobField('wanita');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    resultEl.innerHTML = '';

    const dobPria = readDobField('pria');
    const dobWanita = readDobField('wanita');
    if (!dobPria || !dobWanita) return;

    const wetonPria = getWeton(dobPria.wetonDate);
    const wetonWanita = getWeton(dobWanita.wetonDate);
    const hasil = cariHariBaikPernikahan(wetonPria, wetonWanita);

    if (hasil.length === 0) {
      errorEl.textContent = 'Tidak ditemukan hari baik untuk kombinasi weton ini.';
      return;
    }

    const rows = hasil
      .map((h) => `
        <tr>
          <td>${h.hari} ${h.pasaran}</td>
          <td>${h.total}</td>
          <td>${h.sisa} (${h.nama})</td>
        </tr>
      `)
      .join('');

    resultEl.innerHTML = cardHtml(`
      <h3>Pria: ${wetonPria.hari} ${wetonPria.pasaran} <small>(neptu ${wetonPria.neptu})</small></h3>
      <h3>Wanita: ${wetonWanita.hari} ${wetonWanita.pasaran} <small>(neptu ${wetonWanita.neptu})</small></h3>
      <table class="tabel">
        <caption>${hasil.length} hari baik ditemukan</caption>
        <thead>
          <tr><th>Hari Pasaran</th><th>Total Neptu</th><th>Sisa (Arti)</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `, 'result');
  });

  return () => {
    cleanupPria();
    cleanupWanita();
  };
}
