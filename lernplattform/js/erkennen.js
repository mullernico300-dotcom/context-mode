/* Erkennen: ordnet eine hochgeladene Datei kostenlos (ohne Claude) einem Lernfeld und Thema zu.
   Grundlage sind Stichworte aus Dateiname und (bei Textdateien) Inhalt, verglichen mit den Namen der Fächer,
   Themen und Paragrafen. Fotos und PDFs werden nur über den Dateinamen erkannt; was unklar bleibt,
   wird nicht geraten, sondern als „noch nicht zugeordnet“ markiert (der Abendlauf sortiert es später).
   Reine Funktionen ohne Zugriff auf die Seite, damit sie sich mit node testen lassen. */
(function (root) {
  'use strict';

  const ERSATZ = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss' };
  const norm = (s) => ' ' + String(s || '').toLowerCase().replace(/[äöüß]/g, (c) => ERSATZ[c]).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  /* Wörter, die in fast jedem Namen vorkommen und nichts über das Thema sagen */
  const STOP = new Set(['einem', 'einen', 'einer', 'anderen', 'andere', 'sowie', 'muss', 'wann', 'wird', 'werden', 'nicht', 'oder', 'unter', 'ueber', 'gegen',
    'ohne', 'nach', 'dazu', 'beim', 'bevor', 'durch', 'steuer', 'steuern', 'regeln', 'grundlagen', 'aufgaben', 'aufgabe', 'thema', 'themen', 'mitschrift',
    'unterlagen', 'kosten', 'skript', 'arbeitsblatt', 'zusammenfassung', 'notizen', 'kopie', 'scan', 'dokument', 'datei']);
  /* Dateinamen, die nichts über den Inhalt verraten (Kameranamen, Scans, nur Zahlen) */
  const GENERISCH = /^(img|image|bild|foto|photo|scan|screenshot|bildschirmfoto|dokument|document|datei|file|pxl|dsc|whatsapp|signal|camscanner|unbenannt|neu)\b|^[\d\s._()-]*$/i;

  function woerter(text) {
    const aus = new Set();
    norm(text).trim().split(' ').forEach((w) => {
      if (w.length >= 5 && !STOP.has(w) && !/^\d+$/.test(w)) aus.add(w.slice(0, 6));
    });
    return [...aus];
  }
  /* Gesetzeskürzel (EStG, HGB, BGB …) zählen als ganze Wörter, aber nur schwach, weil sie in mehreren Lernfeldern vorkommen */
  function kuerzel(refs) {
    const aus = new Set();
    (refs || []).forEach((r) => (String(r).match(/\b[A-ZÄÖÜ][A-Za-zäöüÄÖÜ]{2,7}\b/g) || []).forEach((k) => {
      if (/[A-Z]{2}/.test(k) || /(G|B|O)$/.test(k)) aus.add(norm(k).trim());
    }));
    return [...aus].filter((k) => k.length >= 3 && !['siehe', 'abs', 'satz', 'bis', 'und'].includes(k));
  }

  function bauen(entry) {
    const stems = new Set(woerter(entry.name + ' ' + (entry.titel || '')));
    (entry.themen || []).forEach((t) => woerter(t.name).forEach((w) => stems.add(w)));
    (entry.gruppen || []).forEach((g) => woerter(g).forEach((w) => stems.add(w)));
    entry._stems = [...stems];
    entry._kuerzel = kuerzel(entry.refs);
    return entry;
  }
  const vorkommen = (hay, k) => hay.split(k).length - 1;
  const trifft = (hay, k, ganz) => (ganz ? hay.includes(' ' + k + ' ') : hay.includes(k));

  /* Punktzahl einer Wortliste: Name zählt dreifach, Inhalt einfach; seltene Wörter zählen mehr */
  function punkte(hayName, hayText, stems, kuerz, anzahl) {
    let p = 0;
    stems.forEach((k) => {
      const w = 1 / Math.max(1, anzahl.get(k) || 1);
      if (trifft(hayName, k, false)) p += 3 * w;
      else if (hayText) { const c = vorkommen(hayText, k); if (c) p += w * Math.min(c, 5) * 0.5; } // Inhalt: je Treffer 0,5, höchstens 5
    });
    kuerz.forEach((k) => {
      const w = 0.5 / Math.max(1, anzahl.get('#' + k) || 1);
      if (trifft(hayName, k, true)) p += 1.5 * w; else if (hayText && trifft(hayText, k, true)) p += 0.5 * w;
    });
    return p;
  }
  function haeufigkeit(listen) {
    const m = new Map();
    listen.forEach((l) => { (l._stems || []).forEach((k) => m.set(k, (m.get(k) || 0) + 1)); (l._kuerzel || []).forEach((k) => m.set('#' + k, (m.get('#' + k) || 0) + 1)); });
    return m;
  }

  /* Dateiname säubern: Endung ab, Unterstriche weg, Anfang groß */
  function sauber(name) {
    const stamm = String(name || '').replace(/\.[A-Za-z0-9]{1,5}$/, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
    return stamm.charAt(0).toUpperCase() + stamm.slice(1);
  }
  const istGenerisch = (name) => GENERISCH.test(sauber(name));
  const endungVon = (name) => { const m = /(\.[A-Za-z0-9]{1,5})$/.exec(String(name || '')); return m ? m[1].toLowerCase() : ''; };
  const tagDe = (d) => d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* kandidaten: [{ key, name, titel, nummer, themen:[{id,name}], gruppen:[Name], refs:[…], schluessel:[regex-Namen] }] */
  function erkenne(dateiname, text, kandidaten, optionen) {
    const opt = optionen || {};
    const liste = kandidaten.map(bauen);
    const hayName = norm(dateiname.replace(/\.[A-Za-z0-9]{1,5}$/, ''));
    const hayText = text ? norm(text) : '';
    let kand = null, sicher = false, grund = '', top = [];

    if (opt.festesFach) {
      kand = liste.find((k) => k.key === opt.festesFach) || null;
      sicher = !!kand; grund = 'Fach vorgegeben';
    } else {
      const lf = /(?:\blf|lernfeld)[\s._-]*0*(\d{1,2})\b/i.exec(dateiname) || /(?:\blf|lernfeld)[\s._-]*0*(\d{1,2})\b/i.exec((text || '').slice(0, 600));
      if (lf) kand = liste.find((k) => k.nummer != null && String(k.nummer) === lf[1]) || null;
      if (kand) { sicher = true; grund = 'Lernfeld im Namen'; }
      if (!kand) {
        const f = norm(dateiname);
        kand = liste.find((k) => (k.schluessel || []).some((s) => f.includes(' ' + s + ' '))) || null;
        if (kand) { sicher = true; grund = 'Fach im Namen'; }
      }
      if (!kand) {
        const anz = haeufigkeit(liste);
        const bew = liste.map((k) => ({ k, p: punkte(hayName, hayText, k._stems, k._kuerzel, anz) })).sort((a, b) => b.p - a.p);
        top = bew.slice(0, 3).map((x) => [x.k.name, Math.round(x.p * 100) / 100]);
        if (bew.length && bew[0].p >= (hayText ? 2 : 2.5) && bew[0].p >= 1.6 * (bew[1] ? bew[1].p : 0)) { kand = bew[0].k; sicher = true; grund = 'Stichworte'; }
      }
    }
    if (!kand) return { kandidat: null, thema: null, sicher: false, grund: 'unklar', top };

    /* Thema im Lernfeld: Abdeckung der Themenwörter (Name zählt voll, Inhalt ein Drittel), vorhandene Themen der Datenbank bevorzugt */
    let thema = null;
    const bew = (kand.themen || []).map((t) => {
      const st = woerter(t.name);
      let p = 0;
      st.forEach((k) => { if (trifft(hayName, k, false)) p += 1; else if (hayText && trifft(hayText, k, false)) p += 1 / 3; });
      return { t, p: st.length ? p / Math.sqrt(st.length) : 0 };
    }).sort((x, y) => y.p - x.p);
    if (bew.length && bew[0].p >= 0.6) {
      const dbTreffer = bew.find((x) => x.t.id && x.p >= 0.7 * bew[0].p);
      const wahl = (dbTreffer || bew[0]).t;
      thema = { id: wahl.id || null, name: wahl.name, neu: !wahl.id, geraten: false };
    }
    if (!thema && !istGenerisch(dateiname) && woerter(sauber(dateiname)).length) thema = { id: null, name: sauber(dateiname), neu: true, geraten: true };
    return { kandidat: kand, thema, sicher, grund, top };
  }

  /* Anzeigename: sprechend, wenn der Dateiname nichts sagt */
  function anzeigename(dateiname, themaName, jetzt) {
    if (!istGenerisch(dateiname)) return sauber(dateiname) + endungVon(dateiname);
    return `${themaName || 'Unterlage'} – ${tagDe(jetzt || new Date())}${endungVon(dateiname)}`;
  }

  /* Kandidaten aus den Lernfeldern des Trainers, den Fächern und den Themen der Datenbank bauen.
     Lernfelder ohne Fach in der Datenbank (z. B. LF 10) sind trotzdem Kandidaten; das Fach wird erst beim Zuordnen angelegt. */
  function kandidatenAus(lernfelder, faecher, topics) {
    const res = [], benutzt = new Set();
    const ohneUebersicht = (t) => !/^(lernuebersicht|inhaltsverzeichnis)/.test(norm(t.name).trim());
    function eintrag(name, s, lf, dbThemen) {
      const m = /lf\s*0*(\d+)/i.exec(name || '');
      const gruppen = lf ? [...new Set((lf.paragrafen || []).map((p) => p.gruppe).filter(Boolean))] : [];
      const themen = dbThemen.filter(ohneUebersicht).map((t) => ({ id: t.id, name: t.name }));
      gruppen.forEach((g) => { if (!themen.some((t) => norm(t.name) === norm(g))) themen.push({ id: null, name: g }); });
      const stamm = norm(name).trim();
      return {
        key: s ? 's:' + s.id : 'l:' + lf.id, subjectId: s ? s.id : null, lfId: lf ? lf.id : null, name,
        titel: lf ? (lf.titel || '') + ' ' + (lf.beschreibung || '') : '', farbe: (s && s.color) || (lf && lf.farbe) || '#6366f1',
        nummer: m ? m[1] : (lf && /^lf/i.test(lf.id) ? lf.nummer : null), themen, gruppen,
        refs: lf ? [...new Set((lf.paragrafen || []).map((p) => p.ref))] : [],
        schluessel: /[a-z]{5,}/.test(stamm) ? [stamm] : []
      };
    }
    faecher.forEach((s) => {
      const m = /lf\s*0*(\d+)/i.exec(s.name || '');
      let lf = null;
      if (m) lf = lernfelder.find((l) => String(l.nummer) === m[1] && /^lf/i.test(l.id)) || null;
      else if (/sozial/i.test(s.name || '')) lf = lernfelder.find((l) => l.id === 'sk') || null;
      if (lf) benutzt.add(lf.id);
      res.push(eintrag(s.name || '', s, lf, topics.filter((t) => t.subjectId === s.id)));
    });
    lernfelder.forEach((lf) => { if (!benutzt.has(lf.id) && /^lf/i.test(lf.id)) res.push(eintrag('LF ' + lf.nummer, null, lf, [])); });
    return res;
  }

  root.Erkennen = { erkenne, anzeigename, istGenerisch, sauber, norm, kandidatenAus };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Erkennen;
})(typeof window !== 'undefined' ? window : globalThis);
