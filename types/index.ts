export interface ProjectSettings {
  standardStundensatz: number;
  materialaufschlag: number;
  entsorgungProTonne: number;
  anfahrtPauschale: number;
  anfahrtKmPreis: number;
  anfahrtKm: number;
}

export interface WandItem {
  id: string;
  name: string;
  typ: 'tapete' | 'trockenbau_standard' | 'trockenbau_schwer' | 'osb_platten' | 'trockenbau_osb_gips' | 'fliesen';
  flaeche: number;
  stundenPreis: number;
  zeitProQm: number;
  materialProQm: number;
}

export interface BodenItem {
  id: string;
  name: string;
  typ: 'estrich' | 'fliesen' | 'teppich_geklebt' | 'teppich_lose' | 'parkett_geklebt' | 'parkett_schwimmend';
  flaeche: number;
  stundenPreis: number;
  zeitProQm: number;
  materialProQm: number;
}

export interface SockelItem {
  id: string;
  name: string;
  typ: 'kunststoff' | 'holz' | 'fliesen';
  laenge: number;
  stundenPreis: number;
  zeitProMeter: number;
  materialProMeter: number;
}

export interface SanitaerItem {
  id: string;
  name: string;
  typ: 'waschbecken' | 'urinal' | 'wc' | 'dusche' | 'badewanne';
  anzahl: number;
  stundenPreis: number;
  zeitProStueck: number;
  materialProStueck: number;
}

export interface TrennwandItem {
  id: string;
  name: string;
  typ: 'wc_kabine_hpl' | 'urinal_trennwand_glas' | 'urinal_trennwand_hpl';
  anzahl: number;
  stundenPreis: number;
  zeitProStueck: number;
  materialProStueck: number;
}

export interface SonstigesItem {
  id: string;
  name: string;
  bezeichnung: string;
  anzahl: number;
  stundenPreis: number;
  zeitProEinheit: number;
  materialProEinheit: number;
}

export interface WiederaufbauWandItem {
  id: string;
  name: string;
  typ: 'tapete_neu' | 'trockenbau_standard_neu' | 'trockenbau_schwer_neu' | 'osb_platten_neu' | 'trockenbau_osb_gips_neu' | 'fliesen_neu';
  flaeche: number;
  stundenPreis: number;
  zeitProQm: number;
  materialProQm: number;
}

export interface WiederaufbauBodenItem {
  id: string;
  name: string;
  typ: 'estrich_neu' | 'fliesen_neu' | 'teppich_neu' | 'parkett_neu' | 'vinyl_neu';
  flaeche: number;
  stundenPreis: number;
  zeitProQm: number;
  materialProQm: number;
}

export interface WerkzeugItem {
  id: string;
  bezeichnung: string;
  anzahl: number;
  tage: number;
  preisProTag: number;
}

export interface CalculatorState {
  projekt: {
    nummer: string;
    bezeichnung: string;
    auftraggeber: string;
    anschrift: string;
    datum: string;
  };
  settings: ProjectSettings;
  waendeRueckbau: WandItem[];
  boedenRueckbau: BodenItem[];
  sockel: SockelItem[];
  sanitaer: SanitaerItem[];
  trennwaende: TrennwandItem[];
  sonstiges: SonstigesItem[];
  waendeWiederaufbau: WiederaufbauWandItem[];
  boedenWiederaufbau: WiederaufbauBodenItem[];
  werkzeuge: WerkzeugItem[];
}

export interface Calculation {
  arbeitsstunden: number;
  arbeitskosten: number;
  materialkosten: number;
  gesamtgewicht: number;
  entsorgungskosten: number;
  anfahrtskosten: number;
  werkzeugkosten: number;
  nettobetrag: number;
  mwst: number;
  bruttobetrag: number;
}
