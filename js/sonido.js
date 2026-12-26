/* sonido.js · sonido real sin archivos: todo se sintetiza con WebAudio (mar, bruma, imprenta, sellos). Botón ♪ = activar / silenciar de verdad.
   No suena nada hasta el primer gesto del jugador (política de autoplay). Preferencia guardada en el perfil y en localStorage. */
const Sonido = (() => {
  let ctx = null, master = null, amb = null, ambTipo = null, imprentaT = null;
  let on = (() => { try { return localStorage.getItem('ri-sonido') !== '0'; } catch (e) { return true; } })();
  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ctx.destination); return ctx;
  }
  function ruido(seg = 2) { const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0); let ult = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; ult = (ult + 0.02 * w) / 1.02; d[i] = ult * 3.5; } return b; }
  function ambiente(tipo) { // 'mar' | 'noche' | 'interior' | 'taller' | null
    ambTipo = tipo; if (!ctx) return; if (amb) { const a = amb; a.g.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => { try { a.src.stop(); } catch (e) {} }, 1500); amb = null; }
    if (!tipo) return;
    const src = ctx.createBufferSource(); src.buffer = ruido(4); src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = tipo === 'mar' ? 520 : tipo === 'noche' ? 380 : tipo === 'taller' ? 900 : 260;
    const g = ctx.createGain(); g.gain.value = 0;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = tipo === 'mar' ? 0.12 : 0.05; lg.gain.value = tipo === 'mar' ? 0.10 : 0.03; lfo.connect(lg); lg.connect(g.gain); lfo.start();
    src.connect(f); f.connect(g); g.connect(master); src.start();
    g.gain.setTargetAtTime(tipo === 'mar' ? 0.16 : tipo === 'interior' ? 0.04 : 0.08, ctx.currentTime, 1.2);
    amb = { src, g };
  }
  function tono(fr, dur, tipo = 'sine', vol = 0.18, cuando = 0) { if (!ctx || !on) return; const t = ctx.currentTime + cuando, o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(fr, t); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05); }
  function golpe(vol = 0.3, cuando = 0, fr = 1800) { if (!ctx || !on) return; const t = ctx.currentTime + cuando, s = ctx.createBufferSource(); s.buffer = ruido(0.2); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fr; const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.2); }
  const sfx = {
    pista() { tono(880, 0.5, 'triangle', 0.14); tono(1318, 0.7, 'triangle', 0.10, 0.08); },
    sello() { golpe(0.45, 0, 300); tono(110, 0.18, 'sine', 0.25); },
    pagina() { golpe(0.12, 0, 3200); golpe(0.08, 0.05, 2400); },
    clic() { golpe(0.08, 0, 2600); },
    asalto(ok) { if (ok) { tono(660, 0.25, 'square', 0.06); tono(990, 0.35, 'square', 0.05, 0.1); } else { tono(220, 0.35, 'sawtooth', 0.05); } },
    campana() { tono(523, 1.2, 'sine', 0.12); tono(784, 1.4, 'sine', 0.06, 0.02); },
    frase() { tono(740, 0.3, 'sine', 0.10); tono(988, 0.4, 'sine', 0.08, 0.12); }
  };
  function imprenta(si) { clearInterval(imprentaT); imprentaT = null; if (!si) return; let k = 0; imprentaT = setInterval(() => { golpe(0.25, 0, k % 2 ? 900 : 500); k++; }, 260); }
  function poner(v) {
    on = !!v; try { localStorage.setItem('ri-sonido', on ? '1' : '0'); } catch (e) {}
    if (typeof state === 'object' && state) state.sonido = on;
    if (on) { init(); if (ctx && ctx.state === 'suspended') ctx.resume(); if (ambTipo && !amb) ambiente(ambTipo); }
    if (master) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.05);
    if (!on) imprenta(false);
    document.querySelectorAll('[data-acc="sonido"]').forEach(b => { b.classList.toggle('off', !on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.title = on ? 'Silenciar' : 'Activar sonido'; });
  }
  const desbloquear = () => { if (on) { init(); if (ctx && ctx.state === 'suspended') ctx.resume(); if (ambTipo && !amb) ambiente(ambTipo); } };
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, desbloquear, { passive: true }));
  return { poner, alternar: () => poner(!on), activo: () => on, ambiente, sfx: n => { if (on && sfx[n]) { init(); sfx[n](); } }, asalto: ok => { if (on) { init(); sfx.asalto(ok); } }, imprenta, init, estado: () => ({ on, ctx: ctx ? ctx.state : 'sin-iniciar', amb: ambTipo }) };
})();
window.Sonido = Sonido;
