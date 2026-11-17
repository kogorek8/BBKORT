// KARTA KOLEKCJONERSKA zawodnika: zdjęcie, OVR, pozycja, 6 statystyk, rodzaj karty wg OVR
import { api } from '../api/index.js';
import { t } from '../i18n.js';
import { SPORT_ICON } from '../rules.js';
import { skillKeys, skillsOf, ovr, cardTier } from '../skills.js';
import { esc, modal, toast } from '../ui.js';
import { store, act, teamById, errText } from '../state.js';

// values: paski do pokazania (domyślnie zatwierdzone); photo: adres zdjęcia (domyślnie zatwierdzone)
export function playerCard(p, opts = {}) {
  const tm = p.team_id ? teamById(p.team_id) : null;
  const sport = tm ? tm.sport : p.sport;
  const values = opts.values !== undefined ? opts.values : skillsOf(p, sport);
  const o = ovr(values, sport, p.position);
  const tierName = cardTier(o);
  const photo = opts.photo !== undefined ? opts.photo : p.photo_url;
  const keys = skillKeys(sport);
  const stat = (k) => `<div class="cc-stat"><b>${values ? values[k] ?? '–' : '–'}</b><span>${t('ab_' + k)}</span></div>`;
  return `<div class="cc cc-${tierName} f-${esc(p.frame || 'none')} ${opts.small ? 'cc-small' : ''}" style="--c:${esc(tm?.color || '#ff7a1a')}">
    <div class="cc-shine"></div>
    <div class="cc-top">
      <div class="cc-ovr"><b>${o ?? '–'}</b><span>${esc(p.position || '—')}</span><i>${SPORT_ICON[sport]}</i>${tm ? `<em style="background:${esc(tm.color)}">${esc(tm.tag)}</em>` : ''}</div>
      <div class="cc-photo">${photo ? `<img src="${esc(photo)}" alt="${esc(p.nick)}">` : `<div class="cc-nophoto">${p.number != null ? '#' + p.number : '👤'}</div>`}</div>
    </div>
    <div class="cc-name">${esc(p.nick)}</div>
    <div class="cc-sub">${tm ? esc(tm.name) : t('free_agent')}${p.number != null ? ' · #' + p.number : ''}${p.height_cm ? ' · ' + p.height_cm + ' cm' : ''}</div>
    <div class="cc-stats">${keys.slice(0, 3).map(stat).join('')}<div class="cc-div"></div>${keys.slice(3, 6).map(stat).join('')}</div>
    <div class="cc-foot"><span>${t('ct_' + tierName)}</span><span>OG SPOT</span></div>
  </div>`;
}

// zdjęcie → przycięte do proporcji karty (3:4), max 600×800, JPEG
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const W = 600, H = 800, c = document.createElement('canvas');
      c.width = W; c.height = H;
      const r = Math.max(W / img.width, H / img.height);
      const w = img.width * r, h = img.height * r;
      c.getContext('2d').drawImage(img, (W - w) / 2, (H - h) * 0.3, w, h);   // kadr lekko od góry (twarz)
      c.toBlob((b) => (b ? resolve({ blob: b, dataUrl: c.toDataURL('image/jpeg', 0.8) }) : reject(new Error('photo'))), 'image/jpeg', 0.82);
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => reject(new Error('photo'));
    img.src = URL.createObjectURL(file);
  });
}

export function openPhotoUpload(p) {
  modal(`<h3>📷 ${t('photo_title')}</h3>
    <p class="small muted">${t('photo_hint')}</p>
    <div id="ph-prev" class="ph-prev">${playerCard(p, { photo: p.photo_pending || p.photo_url, small: true })}</div>
    <input type="file" id="ph-file" accept="image/*">
    <div class="row end">${p.photo_url || p.photo_pending ? `<button class="btn ghost danger" id="ph-del">${t('photo_remove')}</button>` : ''}
      <button class="btn ghost" data-close>${t('cancel')}</button><button class="btn primary" id="ph-ok" disabled>${t('photo_send')}</button></div>`,
  (m, close) => {
    let ready = null;
    m.querySelector('#ph-file').onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        ready = await resizePhoto(f);
        m.querySelector('#ph-prev').innerHTML = playerCard(p, { photo: ready.dataUrl, small: true });
        m.querySelector('#ph-ok').disabled = false;
      } catch { toast(t('photo_bad'), 'err'); }
    };
    m.querySelector('#ph-ok').onclick = async () => {
      const btn = m.querySelector('#ph-ok'); btn.disabled = true; btn.textContent = '…';
      try {
        const url = await api.uploadPhoto(ready, store.me.id);
        if (await act('set_photo', { p_url: url }, store.me.is_admin || store.me.is_moderator ? 'ok_saved' : 'ok_photo_sent')) close();
      } catch (e) { toast(errText(e), 'err'); btn.disabled = false; btn.textContent = t('photo_send'); }
    };
    const del = m.querySelector('#ph-del');
    if (del) del.onclick = async () => { if (await act('set_photo', { p_url: '' }, 'ok_saved')) close(); };
  });
}

