import type { CalculatorState, Calculation } from '@/types';

// Database für Rückbau-Zeiten und Gewichte
export const RUECKBAU_DB = {
  wand: {
    tapete: { name: 'Tapete entfernen', zeit: 15, gewicht: 0.5 },
    trockenbau_standard: { name: 'Trockenbau Standard (1-lagig)', zeit: 35, gewicht: 12 },
    trockenbau_schwer: { name: 'Trockenbau 2-lagig', zeit: 55, gewicht: 22 },
    osb_platten: { name: 'OSB-Platten entfernen', zeit: 40, gewicht: 18 },
    trockenbau_osb_gips: { name: 'Trockenbau OSB + Gips (Doppelbeplankung)', zeit: 65, gewicht: 28 },
    fliesen: { name: 'Wandfliesen entfernen', zeit: 75, gewicht: 35 },
  },
  boden: {
    estrich: { name: 'Estrich entfernen', zeit: 90, gewicht: 100 },
    fliesen: { name: 'Bodenfliesen entfernen', zeit: 85, gewicht: 40 },
    teppich_geklebt: { name: 'Teppich (geklebt) entfernen', zeit: 45, gewicht: 8 },
    teppich_lose: { name: 'Teppich (lose) entfernen', zeit: 12, gewicht: 6 },
    parkett_geklebt: { name: 'Parkett (geklebt) entfernen', zeit: 60, gewicht: 15 },
    parkett_schwimmend: { name: 'Parkett (schwimmend) entfernen', zeit: 25, gewicht: 12 },
  },
  sockel: {
    kunststoff: { name: 'Kunststoff-Sockel', zeit: 4, gewicht: 0.3, material: 3.5 },
    holz: { name: 'Holz-Sockel', zeit: 6, gewicht: 0.4, material: 5.5 },
    fliesen: { name: 'Fliesen-Sockel', zeit: 10, gewicht: 1.2, material: 0 },
  },
  sanitaer: {
    waschbecken: { name: 'Waschbecken demontieren', zeit: 45, gewicht: 15 },
    urinal: { name: 'Urinal demontieren', zeit: 50, gewicht: 18 },
    wc: { name: 'WC demontieren', zeit: 60, gewicht: 25 },
    dusche: { name: 'Dusche demontieren', zeit: 90, gewicht: 40 },
    badewanne: { name: 'Badewanne demontieren', zeit: 120, gewicht: 80 },
  },
  trennwand: {
    wc_kabine_hpl: { name: 'WC-Kabine HPL demontieren', zeit: 120, gewicht: 50 },
    urinal_trennwand_glas: { name: 'Urinal-Trennwand Glas demontieren', zeit: 60, gewicht: 25 },
    urinal_trennwand_hpl: { name: 'Urinal-Trennwand HPL demontieren', zeit: 50, gewicht: 15 },
  },
};

export const WIEDERAUFBAU_DB = {
  wand: {
    tapete_neu: { name: 'Tapete anbringen', zeit: 20, material: 4.5 },
    trockenbau_standard_neu: { name: 'Trockenbau Standard aufbauen', zeit: 40, material: 18 },
    trockenbau_schwer_neu: { name: 'Trockenbau 2-lagig aufbauen', zeit: 65, material: 32 },
    osb_platten_neu: { name: 'OSB-Platten montieren', zeit: 45, material: 22 },
    trockenbau_osb_gips_neu: { name: 'Trockenbau OSB + Gips aufbauen', zeit: 75, material: 38 },
    fliesen_neu: { name: 'Wandfliesen verlegen', zeit: 95, material: 45 },
  },
  boden: {
    estrich_neu: { name: 'Estrich verlegen', zeit: 30, material: 12 },
    fliesen_neu: { name: 'Bodenfliesen verlegen', zeit: 100, material: 50 },
    teppich_neu: { name: 'Teppich verlegen', zeit: 35, material: 22 },
    parkett_neu: { name: 'Parkett verlegen', zeit: 55, material: 35 },
    vinyl_neu: { name: 'Vinyl/Designboden verlegen', zeit: 40, material: 28 },
  },
};

export function calculateTotal(state: CalculatorState): Calculation {
  let arbeitsstunden = 0;
  let arbeitskosten = 0;
  let materialkosten = 0;
  let gesamtgewicht = 0;

  // Rückbau Wände
  state.waendeRueckbau.forEach((item) => {
    const db = RUECKBAU_DB.wand[item.typ];
    const stunden = (item.flaeche * item.zeitProQm) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.flaeche * item.materialProQm;
    gesamtgewicht += item.flaeche * db.gewicht;
  });

  // Rückbau Böden
  state.boedenRueckbau.forEach((item) => {
    const db = RUECKBAU_DB.boden[item.typ];
    const stunden = (item.flaeche * item.zeitProQm) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.flaeche * item.materialProQm;
    gesamtgewicht += item.flaeche * db.gewicht;
  });

  // Sockel
  state.sockel.forEach((item) => {
    const db = RUECKBAU_DB.sockel[item.typ];
    const stunden = (item.laenge * item.zeitProMeter) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.laenge * item.materialProMeter;
    gesamtgewicht += item.laenge * db.gewicht;
  });

  // Sanitär
  state.sanitaer.forEach((item) => {
    const db = RUECKBAU_DB.sanitaer[item.typ];
    const stunden = (item.anzahl * item.zeitProStueck) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.anzahl * item.materialProStueck;
    gesamtgewicht += item.anzahl * db.gewicht;
  });

  // Trennwände
  state.trennwaende.forEach((item) => {
    const db = RUECKBAU_DB.trennwand[item.typ];
    const stunden = (item.anzahl * item.zeitProStueck) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.anzahl * item.materialProStueck;
    gesamtgewicht += item.anzahl * db.gewicht;
  });

  // Sonstiges
  state.sonstiges.forEach((item) => {
    const stunden = (item.anzahl * item.zeitProEinheit) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    materialkosten += item.anzahl * item.materialProEinheit;
  });

  // Wiederaufbau Wände
  state.waendeWiederaufbau.forEach((item) => {
    const stunden = (item.flaeche * item.zeitProQm) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    const baseMaterial = item.flaeche * item.materialProQm;
    const mitAufschlag = baseMaterial * (1 + state.settings.materialaufschlag / 100);
    materialkosten += mitAufschlag;
  });

  // Wiederaufbau Böden
  state.boedenWiederaufbau.forEach((item) => {
    const stunden = (item.flaeche * item.zeitProQm) / 60;
    arbeitsstunden += stunden;
    arbeitskosten += stunden * item.stundenPreis;
    const baseMaterial = item.flaeche * item.materialProQm;
    const mitAufschlag = baseMaterial * (1 + state.settings.materialaufschlag / 100);
    materialkosten += mitAufschlag;
  });

  // Entsorgung
  const tonnen = gesamtgewicht / 1000;
  const entsorgungskosten = tonnen * state.settings.entsorgungProTonne;

  // Anfahrt
  const anfahrtskosten =
    state.settings.anfahrtPauschale + state.settings.anfahrtKm * state.settings.anfahrtKmPreis;

  // Werkzeuge
  const werkzeugkosten = state.werkzeuge.reduce(
    (sum, item) => sum + item.anzahl * item.tage * item.preisProTag,
    0
  );

  // Gesamt
  const nettobetrag =
    arbeitskosten + materialkosten + entsorgungskosten + anfahrtskosten + werkzeugkosten;
  const mwst = nettobetrag * 0.19;
  const bruttobetrag = nettobetrag + mwst;

  return {
    arbeitsstunden,
    arbeitskosten,
    materialkosten,
    gesamtgewicht,
    entsorgungskosten,
    anfahrtskosten,
    werkzeugkosten,
    nettobetrag,
    mwst,
    bruttobetrag,
  };
}
