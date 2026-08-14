import { getWeton } from '../../lib/weton.js';
import { getZodiak } from '../../lib/zodiak.js';
import { getShioElemen } from '../../lib/shio.js';
import { cardHtml } from '../../components/card.js';
import { dobFieldHtml, initDobField, readDobField } from '../../components/dobField.js';

export function mount(container) {
  container.innerHTML = `
    <h2>Cek Profil Diri</h2>
    <p>Masukkan tanggal &amp; waktu lahir buat tahu weton, zodiak, dan shio kamu.</p>
    ${cardHtml(`
      <form id="profil-form">
        ${dobFieldHtml('profil')}
        <button type="submit" class="btn">Cek Profil</button>
      </form>
    `)}
    <div id="profil-result"></div>
  `;

  const form = container.querySelector('#profil-form');
  const resultEl = container.querySelector('#profil-result');
  const cleanupDob = initDobField('profil');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dob = readDobField('profil');
    if (!dob) return;

    const weton = getWeton(dob.wetonDate);
    const zodiak = getZodiak(dob.original);
    const { shio, elemen } = getShioElemen(dob.original.getFullYear());

    resultEl.innerHTML = cardHtml(`
      <h3>Weton: ${weton.hari} ${weton.pasaran} <small>(neptu ${weton.neptu})</small></h3>
      <p>Zodiak: <strong>${zodiak}</strong></p>
      <p>Shio: <strong>${shio}</strong> — Elemen: <strong>${elemen}</strong></p>
    `, 'result');
  });

  return cleanupDob;
}
