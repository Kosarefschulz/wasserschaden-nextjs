"use client";

import { Calculator, FileText, Settings, Wrench, BarChart3, Save, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCalculatorStore } from "@/lib/store";
import { calculateTotal } from "@/lib/calculations";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function HomePage() {
  const {
    projekt,
    updateProjekt,
    settings,
    updateSettings,
    waendeRueckbau,
    addWandRueckbau,
    werkzeuge,
    exportData,
  } = useCalculatorStore();

  const calculation = calculateTotal(useCalculatorStore.getState());

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wasserschaden_${projekt.nummer || 'export'}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border/40 shadow-2xl no-print">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-black gradient-text mb-1">
                Wasserschaden Kalkulator PRO
              </h1>
              <p className="text-sm text-muted-foreground">
                Next.js 16 • TypeScript • Zustand • Tailwind CSS
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="success" size="sm" onClick={() => localStorage.setItem('wasserschaden-kalkulator-storage', JSON.stringify(useCalculatorStore.getState()))}>
                <Save className="w-4 h-4" />
                Speichern
              </Button>
              <Button variant="default" size="sm" onClick={handleExport}>
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="einstellungen" className="w-full">
          <TabsList className="w-full justify-start flex-wrap h-auto">
            <TabsTrigger value="einstellungen" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Einstellungen
            </TabsTrigger>
            <TabsTrigger value="rueckbau" className="flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Rückbau
            </TabsTrigger>
            <TabsTrigger value="wiederaufbau" className="flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Wiederaufbau
            </TabsTrigger>
            <TabsTrigger value="werkzeug" className="flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              Werkzeug
            </TabsTrigger>
            <TabsTrigger value="auswertung" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Auswertung
            </TabsTrigger>
            <TabsTrigger value="angebot" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Angebot
            </TabsTrigger>
          </TabsList>

          {/* Einstellungen Tab */}
          <TabsContent value="einstellungen">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Projektdaten</CardTitle>
                  <CardDescription>Grundlegende Informationen zum Projekt</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="projekt-nummer">Projektnummer</Label>
                    <Input
                      id="projekt-nummer"
                      value={projekt.nummer}
                      onChange={(e) => updateProjekt({ nummer: e.target.value })}
                      placeholder="z.B. 2024-001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projekt-bezeichnung">Projektbezeichnung</Label>
                    <Input
                      id="projekt-bezeichnung"
                      value={projekt.bezeichnung}
                      onChange={(e) => updateProjekt({ bezeichnung: e.target.value })}
                      placeholder="z.B. Bürogebäude Sanierung"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="auftraggeber">Auftraggeber</Label>
                    <Input
                      id="auftraggeber"
                      value={projekt.auftraggeber}
                      onChange={(e) => updateProjekt({ auftraggeber: e.target.value })}
                      placeholder="Firmenname"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="anschrift">Anschrift</Label>
                    <Input
                      id="anschrift"
                      value={projekt.anschrift}
                      onChange={(e) => updateProjekt({ anschrift: e.target.value })}
                      placeholder="Straße, PLZ Ort"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preiseinstellungen</CardTitle>
                  <CardDescription>Stundensätze und Aufschläge</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="stundensatz">Standard Stundensatz (€)</Label>
                    <Input
                      id="stundensatz"
                      type="number"
                      step="0.01"
                      value={settings.standardStundensatz}
                      onChange={(e) => updateSettings({ standardStundensatz: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="materialaufschlag">Materialaufschlag (%)</Label>
                    <Input
                      id="materialaufschlag"
                      type="number"
                      step="1"
                      value={settings.materialaufschlag}
                      onChange={(e) => updateSettings({ materialaufschlag: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="entsorgung">Entsorgung pro Tonne (€)</Label>
                    <Input
                      id="entsorgung"
                      type="number"
                      step="0.01"
                      value={settings.entsorgungProTonne}
                      onChange={(e) => updateSettings({ entsorgungProTonne: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="anfahrt-pauschale">Anfahrt Pauschale (€)</Label>
                    <Input
                      id="anfahrt-pauschale"
                      type="number"
                      step="0.01"
                      value={settings.anfahrtPauschale}
                      onChange={(e) => updateSettings({ anfahrtPauschale: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="anfahrt-km">Anfahrt Kilometer</Label>
                    <Input
                      id="anfahrt-km"
                      type="number"
                      step="1"
                      value={settings.anfahrtKm}
                      onChange={(e) => updateSettings({ anfahrtKm: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Rückbau Tab (Placeholder) */}
          <TabsContent value="rueckbau">
            <Card>
              <CardHeader>
                <CardTitle>Rückbau-Kalkulation</CardTitle>
                <CardDescription>Wände, Böden, Sockel, Sanitär & Trennwände</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Calculator className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">Rückbau-Komponenten</h3>
                  <p className="text-muted-foreground mb-6">
                    Hier werden die Rückbau-Formulare für Wände, Böden, etc. angezeigt
                  </p>
                  <Button onClick={addWandRueckbau}>
                    <Calculator className="w-4 h-4" />
                    Wand hinzufügen
                  </Button>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Anzahl Wände: {waendeRueckbau.length}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Auswertung Tab */}
          <TabsContent value="auswertung">
            <Card>
              <CardHeader>
                <CardTitle>Kostenauswertung</CardTitle>
                <CardDescription>Zusammenfassung aller Kosten</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="glass-effect rounded-xl p-6 border border-cyan-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Arbeitsstunden</div>
                    <div className="text-3xl font-bold gradient-text">
                      {formatNumber(calculation.arbeitsstunden)} h
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-blue-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Arbeitskosten</div>
                    <div className="text-3xl font-bold text-blue-400">
                      {formatCurrency(calculation.arbeitskosten)}
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-green-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Materialkosten</div>
                    <div className="text-3xl font-bold text-green-400">
                      {formatCurrency(calculation.materialkosten)}
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-yellow-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Entsorgung</div>
                    <div className="text-3xl font-bold text-yellow-400">
                      {formatCurrency(calculation.entsorgungskosten)}
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-purple-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Werkzeugkosten</div>
                    <div className="text-3xl font-bold text-purple-400">
                      {formatCurrency(calculation.werkzeugkosten)}
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-red-500/30">
                    <div className="text-sm text-muted-foreground mb-1">Bruttobetrag</div>
                    <div className="text-3xl font-bold text-red-400">
                      {formatCurrency(calculation.bruttobetrag)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weitere Tabs (Placeholders) */}
          <TabsContent value="wiederaufbau">
            <Card>
              <CardHeader>
                <CardTitle>Wiederaufbau</CardTitle>
                <CardDescription>Coming soon...</CardDescription>
              </CardHeader>
            </Card>
          </TabsContent>

          <TabsContent value="werkzeug">
            <Card>
              <CardHeader>
                <CardTitle>Werkzeug & Geräte</CardTitle>
                <CardDescription>Anzahl Werkzeuge: {werkzeuge.length}</CardDescription>
              </CardHeader>
            </Card>
          </TabsContent>

          <TabsContent value="angebot">
            <Card>
              <CardHeader>
                <CardTitle>Angebot erstellen</CardTitle>
                <CardDescription>PDF-Export Coming soon...</CardDescription>
              </CardHeader>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
