import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CalculatorState } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface CalculatorStore extends CalculatorState {
  // Actions
  updateProjekt: (data: Partial<CalculatorState['projekt']>) => void;
  updateSettings: (data: Partial<CalculatorState['settings']>) => void;

  // Rückbau Wände
  addWandRueckbau: () => void;
  updateWandRueckbau: (id: string, data: Partial<CalculatorState['waendeRueckbau'][0]>) => void;
  deleteWandRueckbau: (id: string) => void;

  // Rückbau Böden
  addBodenRueckbau: () => void;
  updateBodenRueckbau: (id: string, data: Partial<CalculatorState['boedenRueckbau'][0]>) => void;
  deleteBodenRueckbau: (id: string) => void;

  // Sockel
  addSockel: () => void;
  updateSockel: (id: string, data: Partial<CalculatorState['sockel'][0]>) => void;
  deleteSockel: (id: string) => void;

  // Sanitär
  addSanitaer: () => void;
  updateSanitaer: (id: string, data: Partial<CalculatorState['sanitaer'][0]>) => void;
  deleteSanitaer: (id: string) => void;

  // Trennwände
  addTrennwand: () => void;
  updateTrennwand: (id: string, data: Partial<CalculatorState['trennwaende'][0]>) => void;
  deleteTrennwand: (id: string) => void;

  // Sonstiges
  addSonstiges: () => void;
  updateSonstiges: (id: string, data: Partial<CalculatorState['sonstiges'][0]>) => void;
  deleteSonstiges: (id: string) => void;

  // Wiederaufbau Wände
  addWandWiederaufbau: () => void;
  updateWandWiederaufbau: (id: string, data: Partial<CalculatorState['waendeWiederaufbau'][0]>) => void;
  deleteWandWiederaufbau: (id: string) => void;

  // Wiederaufbau Böden
  addBodenWiederaufbau: () => void;
  updateBodenWiederaufbau: (id: string, data: Partial<CalculatorState['boedenWiederaufbau'][0]>) => void;
  deleteBodenWiederaufbau: (id: string) => void;

  // Werkzeuge
  addWerkzeug: () => void;
  updateWerkzeug: (id: string, data: Partial<CalculatorState['werkzeuge'][0]>) => void;
  deleteWerkzeug: (id: string) => void;

  // Import/Export
  exportData: () => string;
  importData: (jsonString: string) => void;
  resetAll: () => void;
}

const initialState: CalculatorState = {
  projekt: {
    nummer: '',
    bezeichnung: '',
    auftraggeber: '',
    anschrift: '',
    datum: new Date().toISOString().split('T')[0],
  },
  settings: {
    standardStundensatz: 48.0,
    materialaufschlag: 15,
    entsorgungProTonne: 220.0,
    anfahrtPauschale: 150.0,
    anfahrtKmPreis: 0.8,
    anfahrtKm: 0,
  },
  waendeRueckbau: [],
  boedenRueckbau: [],
  sockel: [],
  sanitaer: [],
  trennwaende: [],
  sonstiges: [],
  waendeWiederaufbau: [],
  boedenWiederaufbau: [],
  werkzeuge: [],
};

export const useCalculatorStore = create<CalculatorStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Projekt
      updateProjekt: (data) =>
        set((state) => ({
          projekt: { ...state.projekt, ...data },
        })),

      // Settings
      updateSettings: (data) =>
        set((state) => ({
          settings: { ...state.settings, ...data },
        })),

      // Rückbau Wände
      addWandRueckbau: () =>
        set((state) => ({
          waendeRueckbau: [
            ...state.waendeRueckbau,
            {
              id: uuidv4(),
              name: 'Neue Wand',
              typ: 'trockenbau_standard',
              flaeche: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProQm: 35,
              materialProQm: 0,
            },
          ],
        })),

      updateWandRueckbau: (id, data) =>
        set((state) => ({
          waendeRueckbau: state.waendeRueckbau.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteWandRueckbau: (id) =>
        set((state) => ({
          waendeRueckbau: state.waendeRueckbau.filter((item) => item.id !== id),
        })),

      // Rückbau Böden
      addBodenRueckbau: () =>
        set((state) => ({
          boedenRueckbau: [
            ...state.boedenRueckbau,
            {
              id: uuidv4(),
              name: 'Neuer Boden',
              typ: 'estrich',
              flaeche: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProQm: 25,
              materialProQm: 0,
            },
          ],
        })),

      updateBodenRueckbau: (id, data) =>
        set((state) => ({
          boedenRueckbau: state.boedenRueckbau.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteBodenRueckbau: (id) =>
        set((state) => ({
          boedenRueckbau: state.boedenRueckbau.filter((item) => item.id !== id),
        })),

      // Sockel
      addSockel: () =>
        set((state) => ({
          sockel: [
            ...state.sockel,
            {
              id: uuidv4(),
              name: 'Neuer Sockel',
              typ: 'kunststoff',
              laenge: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProMeter: 4,
              materialProMeter: 3.5,
            },
          ],
        })),

      updateSockel: (id, data) =>
        set((state) => ({
          sockel: state.sockel.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteSockel: (id) =>
        set((state) => ({
          sockel: state.sockel.filter((item) => item.id !== id),
        })),

      // Sanitär
      addSanitaer: () =>
        set((state) => ({
          sanitaer: [
            ...state.sanitaer,
            {
              id: uuidv4(),
              name: 'Neues Sanitär',
              typ: 'waschbecken',
              anzahl: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProStueck: 45,
              materialProStueck: 0,
            },
          ],
        })),

      updateSanitaer: (id, data) =>
        set((state) => ({
          sanitaer: state.sanitaer.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteSanitaer: (id) =>
        set((state) => ({
          sanitaer: state.sanitaer.filter((item) => item.id !== id),
        })),

      // Trennwände
      addTrennwand: () =>
        set((state) => ({
          trennwaende: [
            ...state.trennwaende,
            {
              id: uuidv4(),
              name: 'Neue Trennwand',
              typ: 'wc_kabine_hpl',
              anzahl: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProStueck: 120,
              materialProStueck: 0,
            },
          ],
        })),

      updateTrennwand: (id, data) =>
        set((state) => ({
          trennwaende: state.trennwaende.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteTrennwand: (id) =>
        set((state) => ({
          trennwaende: state.trennwaende.filter((item) => item.id !== id),
        })),

      // Sonstiges
      addSonstiges: () =>
        set((state) => ({
          sonstiges: [
            ...state.sonstiges,
            {
              id: uuidv4(),
              name: 'Neue Position',
              bezeichnung: '',
              anzahl: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProEinheit: 0,
              materialProEinheit: 0,
            },
          ],
        })),

      updateSonstiges: (id, data) =>
        set((state) => ({
          sonstiges: state.sonstiges.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteSonstiges: (id) =>
        set((state) => ({
          sonstiges: state.sonstiges.filter((item) => item.id !== id),
        })),

      // Wiederaufbau Wände
      addWandWiederaufbau: () =>
        set((state) => ({
          waendeWiederaufbau: [
            ...state.waendeWiederaufbau,
            {
              id: uuidv4(),
              name: 'Neue Wand',
              typ: 'trockenbau_standard_neu',
              flaeche: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProQm: 40,
              materialProQm: 18,
            },
          ],
        })),

      updateWandWiederaufbau: (id, data) =>
        set((state) => ({
          waendeWiederaufbau: state.waendeWiederaufbau.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteWandWiederaufbau: (id) =>
        set((state) => ({
          waendeWiederaufbau: state.waendeWiederaufbau.filter((item) => item.id !== id),
        })),

      // Wiederaufbau Böden
      addBodenWiederaufbau: () =>
        set((state) => ({
          boedenWiederaufbau: [
            ...state.boedenWiederaufbau,
            {
              id: uuidv4(),
              name: 'Neuer Boden',
              typ: 'estrich_neu',
              flaeche: 0,
              stundenPreis: state.settings.standardStundensatz,
              zeitProQm: 30,
              materialProQm: 12,
            },
          ],
        })),

      updateBodenWiederaufbau: (id, data) =>
        set((state) => ({
          boedenWiederaufbau: state.boedenWiederaufbau.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteBodenWiederaufbau: (id) =>
        set((state) => ({
          boedenWiederaufbau: state.boedenWiederaufbau.filter((item) => item.id !== id),
        })),

      // Werkzeuge
      addWerkzeug: () =>
        set((state) => ({
          werkzeuge: [
            ...state.werkzeuge,
            {
              id: uuidv4(),
              bezeichnung: '',
              anzahl: 1,
              tage: 0,
              preisProTag: 0,
            },
          ],
        })),

      updateWerkzeug: (id, data) =>
        set((state) => ({
          werkzeuge: state.werkzeuge.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      deleteWerkzeug: (id) =>
        set((state) => ({
          werkzeuge: state.werkzeuge.filter((item) => item.id !== id),
        })),

      // Import/Export
      exportData: () => {
        return JSON.stringify(get(), null, 2);
      },

      importData: (jsonString) => {
        try {
          const data = JSON.parse(jsonString);
          set(data);
        } catch (error) {
          console.error('Fehler beim Importieren:', error);
        }
      },

      resetAll: () => set(initialState),
    }),
    {
      name: 'wasserschaden-kalkulator-storage',
    }
  )
);
