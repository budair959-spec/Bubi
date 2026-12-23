#!/usr/bin/env python3
"""Texte, Quellen und Beschriftungen der Gewebestufen aus szenen3.js und szenen4.js in daten/inhalt.json eintragen.
Die Erklärungen stehen in der Reihenfolge der Beschriftungen (L) der Szene; die Anzahl wird geprüft."""
import json, subprocess, os
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = 'https://www.ncbi.nlm.nih.gov/books/NBK'; SIU = 'https://histology.siu.edu/erg/'; OS = 'https://openstax.org/books/anatomy-and-physiology-2e/pages/'
P = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC'; DU = 'https://histology.oit.duke.edu/NormalBody/'; MI = 'https://histology.medicine.umich.edu/resources/oral-cavity-pharynx-esophagus-stomach'
AT = 'http://www.histologyguide.org/about-us/Sorenson-and-Brelje-Chapter-14-Gastrointestinal-Tract-4th-Edition.pdf'
AX = 'https://link.springer.com/article/10.1007/s10815-016-0652-1'; INN = 'https://stacks.cdc.gov/view/cdc/213368/cdc_213368_DS1.pdf'
T = {}
def s(n, t, la, g, x, f, q, *i): T[n] = dict(t=t, la=la, g=g, x=x, f=f, q=q, i=i)

s('penis', 'Penis im Querschnitt', 'Penis', 'Schaft etwa 3 cm dick',
  'Drei Schwellkörper bilden den Schaft: oben zwei nebeneinander (Corpora cavernosa), unten einer rund um die Harnröhre (Corpus spongiosum). Jeder ist von einer festen Bindegewebshülle umgeben, die an den oberen beiden besonders dick ist. Darüber liegen lockeres Bindegewebe und dünne, verschiebliche Haut.',
  'Ein Penisknochen, wie ihn viele Säugetiere haben, fehlt beim Menschen.', [B+'482236/', 'https://histologyguide.com/slideview/MH-184-penis/19-slide-1.html', SIU+'penis.htm'],
  'Dünn und gut verschieblich, fast ohne Fettgewebe darunter.', 'Feste Hülle aus Kollagen. Sie begrenzt die Ausdehnung und gibt dadurch Steifigkeit.', 'Paariger Schwellkörper mit vielen Bluträumen.', 'Liegt in der Mitte jedes Schwellkörpers und versorgt ihn mit Blut.', 'Trennt die beiden oberen Schwellkörper unvollständig, Blut kann hindurch.', 'Umgibt die Harnröhre und bleibt weicher, damit sie offen bleibt.', 'Leitet Urin und Samenflüssigkeit nach außen.', 'Sammelt das Blut aus den Schwellkörpern.', 'Versorgt Eichel und Haut.', 'Leitet Berührung und andere Empfindungen.')
s('schwellkoerper', 'Schwellkörpergewebe', 'Textus cavernosus', 'Balken etwa 0,1–0,3 mm dick',
  'Das Gewebe ist wie ein Schwamm gebaut: Zwischen Balken aus glatter Muskulatur und Bindegewebe liegen Bluträume, die mit Endothel ausgekleidet sind. Erschlaffen die Muskeln, strömt über die Rankenarterien viel Blut ein, die Räume füllen sich und drücken die abführenden Venen an der Hülle zu.',
  'Signalstoff für das Erschlaffen der Muskeln ist vor allem Stickstoffmonoxid aus Nerven und Endothel.', ['https://digitalhistology.org/organs-systems/reproductive/male/penis/penis-1/', 'https://histologyguide.com/slideview/MH-184-penis/19-slide-1.html', B+'482236/'],
  'Mit Blut gefüllter Hohlraum, weitet sich bei der Erektion.', 'Dünne Zellschicht, die jeden Blutraum auskleidet.', 'Hält die Räume im Ruhezustand eng.', 'Gerüst aus Muskelzellen, Kollagen und elastischen Fasern.', 'Gewundene kleine Arterie, die direkt in die Bluträume mündet.', 'Steuert die glatte Muskulatur.', 'Füllen die Räume; das Blut ist hier in ständigem Austausch.')
s('hoden', 'Hoden im Längsschnitt', 'Testis', 'etwa 4–5 cm lang',
  'Eine feste Bindegewebskapsel umgibt den Hoden. Von ihr ziehen dünne Scheidewände nach innen und teilen ihn in viele Läppchen mit stark gewundenen Samenkanälchen. Alle Kanälchen münden in das Hodennetz, von dort gelangen die Spermien in den Nebenhoden.',
  'Hintereinander gelegt wären die Samenkanälchen eines Hodens mehrere Hundert Meter lang.', [OS+'27-1-anatomy-and-physiology-of-the-testicular-male-reproductive-system', SIU+'testis.htm', DU+'MaleRepro/MaleRepro.html'],
  'Weißliche, feste Kapsel aus Kollagen.', 'Fach mit meist ein bis vier Samenkanälchen.', 'Gewundener Schlauch, in dem Spermien entstehen.', 'Dünne Bindegewebswand zwischen den Läppchen.', 'Netz aus Spalten, in dem alle Kanälchen zusammenlaufen.', 'Verbinden das Hodennetz mit dem Nebenhoden.', 'Hier reifen die Spermien und werden gespeichert.', 'Führt die Spermien zur Harnröhre.')
s('samenkanal', 'Samenkanälchen', 'Tubulus seminiferus', 'etwa 0,2 mm Durchmesser',
  'In der Wand entstehen die Spermien von außen nach innen: Außen teilen sich die Stammzellen, weiter innen liegen immer reifere Stufen, ganz innen die fertigen Spermien. Sertoli-Zellen stützen und ernähren sie. Zwischen den Kanälchen liegen die Leydig-Zellen, die Testosteron bilden.',
  'Von der Stammzelle bis zum Spermium dauert es rund zweieinhalb Monate.', [B+'553142/', SIU+'testis.htm', OS+'27-1-anatomy-and-physiology-of-the-testicular-male-reproductive-system'],
  'Stammzellen ganz außen auf der Basalmembran.', 'Reicht vom Rand bis zur Lichtung und bildet die Blut-Hoden-Schranke.', 'Große Zellen in der Reifeteilung, die das Erbgut halbiert.', 'Runde Zellen mit halbem Chromosomensatz, die sich zu Spermien umformen.', 'Lösen sich von der Wand und treiben in die Lichtung.', 'Hohlraum, in den die Spermien abgegeben werden.', 'Bilden Testosteron und liegen zwischen den Kanälchen.', 'Bewegen durch leichtes Zusammenziehen den Inhalt weiter.', 'Versorgt das Gewebe und nimmt Testosteron auf.')
s('spermium', 'Spermium', 'Spermatozoon', 'etwa 55–60 µm lang, Kopf 4–5 µm',
  'Der Kopf enthält das dicht gepackte Erbgut und trägt vorne eine Kappe mit Enzymen. Dahinter folgen Hals und Mittelstück, in dem Mitochondrien in einer Spirale um den Achsenfaden liegen. Sie liefern Energie für den Schwanz, der nur zum Teil im Bild ist.',
  'Im Spermienkopf ist die DNA nicht um Histone, sondern größtenteils um viel kleinere Protamine gewickelt und daher besonders dicht gepackt.', [AX, 'https://onlinelibrary.wiley.com/doi/10.1002/cm.21338', B+'553142/'],
  'Kappe mit Enzymen, die beim Eindringen in die Eizelle helfen.', 'Halber Chromosomensatz auf kleinstem Raum.', 'Hülle der Zelle, wichtig für das Erkennen der Eizelle.', 'Hier setzt der Achsenfaden an.', 'Mitochondrien wickeln sich um den Achsenfaden und liefern Energie.', 'Bewegliches Gerüst des Schwanzes.', 'Kräftigster Teil des Schwanzes hinter dem Hals.')
s('axonem', 'Achsenfaden einer Geißel oder Zilie', 'Axonema', 'etwa 0,2 µm Durchmesser',
  'Im Querschnitt zeigt sich das 9+2-Muster: neun Doppelröhren außen, zwei einzelne Mikrotubuli in der Mitte. Dynein-Arme laufen unter ATP-Verbrauch an der Nachbarröhre entlang, dadurch biegt sich das ganze Bündel. Gezeigt ist der Grundbau; beim Spermium liegen außen zusätzlich dichte Stützfasern.',
  'Dasselbe Muster treibt Spermien an und lässt die Flimmerhärchen der Atemwege schlagen.', [P+'5204319/', AX, P+'7017342/'],
  'Vollständiger A-Tubulus mit angelagertem, unvollständigem B-Tubulus.', 'Zwei einzelne Mikrotubuli in der Achse.', 'Motorproteine, die an der nächsten Doppelröhre ziehen.', 'Verbindet die Doppelröhre mit der Mitte und steuert den Schlag.', 'Hält benachbarte Doppelröhren zusammen.', 'Hülle der Geißel oder Zilie.')
s('nebenhoden', 'Nebenhodengang', 'Ductus epididymidis', 'Gang etwa 0,2–0,4 mm weit',
  'Der Nebenhoden besteht aus einem einzigen, sehr stark gewundenen Gang. Im Schnitt ist derselbe Gang deshalb viele Male getroffen. Hohe Zellen mit langen, unbeweglichen Fortsätzen kleiden ihn aus, innen liegen gespeicherte Spermien.',
  'Ausgestreckt ist der Gang etwa 5 bis 6 Meter lang.', [SIU+'epidid.htm', 'https://ntp.niehs.nih.gov/sites/default/files/2025-03/feb2025-usatlas-epididymis-final.pdf', DU+'MaleRepro/MaleRepro.html'],
  'Immer derselbe Gang, mehrfach angeschnitten.', 'Hohe Zellen, die Flüssigkeit aufnehmen und Stoffe für die Reifung abgeben.', 'Lange, unbewegliche Fortsätze; keine echten Zilien.', 'Kleine Zellen am Rand, die das Epithel erneuern.', 'Dicht gelagert, erst hier werden sie beweglich.', 'Schiebt den Inhalt langsam weiter.', 'Füllt den Raum zwischen den Windungen.')
s('samenleiter', 'Samenleiter im Querschnitt', 'Ductus deferens', 'etwa 3 mm Durchmesser',
  'Der Samenleiter hat eine sehr enge Lichtung und eine ungewöhnlich dicke Muskelwand aus drei Lagen: innen längs, in der Mitte ringförmig, außen längs. Ihr kräftiges Zusammenziehen treibt die Spermien vorwärts.',
  'Die Wand ist so fest, dass man den Samenleiter wie eine Schnur tasten kann.', [SIU+'vas.htm', DU+'MaleRepro/MaleRepro.html', OS+'27-1-anatomy-and-physiology-of-the-testicular-male-reproductive-system'],
  'Durch Längsfalten sternförmig.', 'Hohe Zellen mit Stereozilien und kleine Basalzellen.', 'Dünne innere Muskellage.', 'Kräftige mittlere Lage.', 'Kräftige äußere Lage.', 'Verbindet den Samenleiter mit der Umgebung und führt Gefäße.', 'Venen des Samenstrangs neben dem Samenleiter.')
s('samenblase', 'Samenblase', 'Glandula vesiculosa', 'etwa 5 cm lang, Wand hier 2–3 mm im Bild',
  'Die Samenblase ist ein gewundener Drüsenschlauch. Ihre Schleimhaut bildet hohe, verzweigte Falten und dadurch viele Kammern. Das Epithel gibt eine dickliche, fruchtzuckerreiche Flüssigkeit ab, die Muskelwand presst sie beim Samenerguss aus.',
  'Der größte Teil der Samenflüssigkeit stammt aus den Samenblasen, nicht aus den Hoden.', [B+'499854/', SIU+'semves.htm', DU+'MaleRepro/MaleRepro.html'],
  'Hohe, verzweigte Falten vergrößern die Oberfläche.', 'Ein- bis zweireihige Zellen, die das Sekret bilden.', 'Enthält Fruktose als Energiequelle für die Spermien.', 'Dünner Kern jeder Falte.', 'Innere Muskellage.', 'Äußere Muskellage.')
s('prostata', 'Prostata', 'Prostata', 'Drüsenschläuche etwa 0,2–0,6 mm weit',
  'Verzweigte Drüsenschläuche liegen in einem festen Gerüst aus Bindegewebe und glatter Muskulatur. Das Epithel ist unregelmäßig gefaltet und bildet ein dünnflüssiges, leicht saures Sekret. Mit dem Alter entstehen in den Schläuchen oft geschichtete Körperchen.',
  'Das Sekret enthält PSA, ein Enzym, das die Samenflüssigkeit nach dem Erguss wieder verflüssigt.', [B+'540987/', SIU+'prostate.htm', DU+'MaleRepro/MaleRepro.html'],
  'Weite, gefaltete Drüsenlichtung.', 'Hohe Zellen, darunter flache Basalzellen.', 'Geschichtetes Körperchen aus eingedicktem Sekret.', 'Festes Gerüst zwischen den Drüsen.', 'Presst das Sekret beim Samenerguss aus.', 'Versorgt das Drüsengewebe.')
s('luftroehre', 'Wand der Luftröhre', 'Trachea', 'Wand etwa 2–3 mm dick',
  'Innen liegt ein Flimmerepithel, darunter Bindegewebe mit Schleimdrüsen. Hufeisenförmige Spangen aus hyalinem Knorpel halten die Luftröhre offen; nach hinten sind sie durch glatte Muskulatur geschlossen.',
  'Die Luftröhre hat etwa 16 bis 20 Knorpelspangen.', [B+'448070/', B+'541061/', 'https://histologylab.ctl.columbia.edu/lab14'],
  'Mehrreihiges Epithel mit Zilien und Becherzellen.', 'Lockeres Bindegewebe mit vielen elastischen Fasern.', 'Bildet Schleim und dünnflüssiges Sekret.', 'Leitet das Sekret an die Oberfläche.', 'Hülle, aus der der Knorpel wächst und ernährt wird.', 'Hält die Atemwege offen.', 'Liegen einzeln oder in kleinen Gruppen in ihren Höhlen.', 'Verbindet die Luftröhre mit der Umgebung.')
s('flimmer', 'Flimmerepithel', 'Epithelium pseudostratificatum ciliatum', 'etwa 50 µm hoch',
  'Alle Zellen stehen auf der Basalmembran, aber nicht alle reichen bis oben. Deshalb liegen die Kerne in verschiedenen Höhen. Becherzellen geben Schleim ab, der Staub und Keime festhält. Die Zilien schieben ihn wie ein Förderband Richtung Rachen.',
  'Eine Flimmerzelle trägt etwa 200 bis 300 Zilien.', [B+'541061/', 'https://histologylab.ctl.columbia.edu/lab14', B+'448070/'],
  'Fängt Staub und Keime ab.', 'Bewegliche Härchen, die im Takt schlagen.', 'Verankerung jeder Zilie in der Zelle.', 'Hohe Zelle mit vielen Zilien.', 'Bildet und entleert Schleim.', 'Liegt je nach Zelltyp in anderer Höhe.', 'Kleine Vorläuferzelle für Nachschub.', 'Dünne Unterlage des Epithels.', 'Trägt Blutgefäße und Abwehrzellen.')
s('stimmlippe', 'Stimmlippe', 'Plica vocalis', 'Schleimhaut etwa 1 mm dick',
  'Die Stimmlippe besteht aus Schichten: Plattenepithel, eine lockere, gallertige Lage (Reinke-Raum), das feste Stimmband und darunter der Stimmmuskel. Beim Sprechen schwingt die weiche Deckschicht über dem festeren Untergrund. An den übrigen Teilen des Kehlkopfs liegt meist Flimmerepithel.',
  'Beim Sprechen schwingen die Stimmlippen meist rund 100 bis 250 Mal pro Sekunde.', [B+'535342/'],
  'Widerstandsfähige Deckschicht am schwingenden Rand.', 'Lockere Lage, auf der die Deckschicht gleitet.', 'Elastische und kollagene Fasern in Längsrichtung.', 'Quergestreifter Muskel, verändert Spannung und Dicke.', 'Hier berühren sich die beiden Stimmlippen.', 'Befeuchten die Stimmlippe; am freien Rand selbst fehlen sie.')
s('knorpel', 'Hyaliner Knorpel', 'Cartilago hyalina', 'Zellhöhlen etwa 20–40 µm',
  'Knorpel besteht fast nur aus fester, wasserreicher Grundsubstanz, in der wenige Zellen in kleinen Höhlen liegen. Er enthält weder Blutgefäße noch Nerven und wird durch Stofftransport aus der Umgebung ernährt. Am Rand liegt meist eine Knorpelhaut, die auf Gelenkflächen fehlt.',
  'Weil Blutgefäße fehlen, heilt verletzter Knorpel nur schlecht.', [B+'557576/', OS+'4-3-connective-tissue-supports-and-protects'],
  'Bindegewebshülle mit Vorläuferzellen; fehlt am Gelenkknorpel.', 'Flache Zellen direkt unter der Knorpelhaut.', 'Bildet und erhält die Grundsubstanz.', 'Tochterzellen einer Knorpelzelle, die beieinander geblieben sind.', 'Dunkler gefärbter Saum um die Zellgruppe.', 'Kollagen Typ II, Proteoglykane und viel Wasser.')
s('chondrozyt', 'Knorpelzelle', 'Chondrocytus', 'etwa 10–20 µm',
  'Die Knorpelzelle liegt allein in ihrer Höhle und stellt Kollagen Typ II und Aggrekan her. Aggrekan bindet sehr viel Wasser. Dadurch wird der Knorpel druckfest und federt Stöße ab.',
  'Knorpelzellen gewinnen ihre Energie größtenteils ohne Sauerstoff, weil im Knorpel wenig davon ankommt.', [B+'557576/', OS+'4-3-connective-tissue-supports-and-protects'],
  'Enthält die Bauanleitung für Kollagen und Aggrekan.', 'Baut die Kollagenketten zusammen.', 'Hängt Zuckerketten an die Proteine und verpackt sie.', 'Wenige, wegen des geringen Sauerstoffangebots.', 'Kleiner Energiespeicher.', 'Dünne Schutzzone direkt um die Zelle.', 'Feines Fasernetz, das dem Zug standhält.', 'Flaschenbürstenförmiges Riesenmolekül, das Wasser festhält.')
s('speiseroehre', 'Wand der Speiseröhre', 'Oesophagus', 'Wand etwa 3–4 mm dick',
  'Ein dickes, unverhorntes Plattenepithel schützt vor harten Bissen. Darunter folgen Bindegewebe, eine kräftige Schleimhautmuskulatur, die Submukosa mit Schleimdrüsen und zwei Muskellagen, die die Nahrung nach unten schieben.',
  'Oben besteht die Muskelwand aus quergestreifter, unten aus glatter Muskulatur; im mittleren Teil ist sie gemischt.', [MI, AT],
  'Viele Zelllagen als Schutz gegen Reibung.', 'Lockeres Bindegewebe mit Papillen.', 'Kräftige Längsmuskulatur der Schleimhaut.', 'Verschiebeschicht mit Gefäßen und Drüsen.', 'Macht die Oberfläche gleitfähig.', 'Leitet den Schleim durch das Epithel.', 'Schnürt hinter dem Bissen ein.', 'Steuert die Bewegung der Wand.', 'Verkürzt den Abschnitt vor dem Bissen.', 'Bindegewebe, das die Speiseröhre im Brustraum befestigt.')
s('plattenepithel', 'Unverhorntes Plattenepithel', 'Epithelium stratificatum squamosum', 'etwa 0,1–0,5 mm dick',
  'Unten auf der Basalmembran teilen sich kleine, runde Zellen. Auf dem Weg nach oben werden sie größer und flacher, bis sie an der Oberfläche abschilfern. Anders als bei der Haut behalten die oberen Zellen ihren Kern und bleiben feucht.',
  'Es bedeckt Stellen mit viel Reibung: Mund, Rachen, Speiseröhre und den Rand der Stimmlippen.', [MI, B+'559063/', AT],
  'Verbrauchte Zelle, die mit Speichel oder Nahrung abgeht.', 'Flache Zellen, die noch einen Kern haben.', 'Größere, vieleckige Zellen.', 'Halten die Zellen fest zusammen.', 'Hier teilen sich die Stammzellen.', 'Grenze zum Bindegewebe.', 'Zapfen aus Bindegewebe, verzahnt beide Schichten.', 'Versorgt das gefäßlose Epithel von unten.')
s('magen', 'Magenwand', 'Gaster', 'Schleimhaut etwa 1 mm dick',
  'Die Oberfläche ist mit kleinen Grübchen übersät, in die lange Magendrüsen münden. Das Oberflächenepithel bildet einen zähen Schleim, der die Wand vor der Säure schützt. Gezeigt ist die Wand von Magenkörper und Magengrund mit Beleg- und Hauptzellen.',
  'Die Muskelwand des Magens hat zusätzlich zu Ring- und Längsmuskeln eine schräge innere Lage.', [OS+'23-4-the-stomach', MI, SIU+'stomach.htm'],
  'Trichter, in den mehrere Drüsen münden.', 'Bildet schützenden Schleim und Bikarbonat.', 'Langer Schlauch, der den Magensaft bildet.', 'Bilden Salzsäure und Intrinsic Factor.', 'Bilden Pepsinogen, liegen vor allem unten.', 'Dünne Muskellage der Schleimhaut.', 'Bindegewebe mit größeren Gefäßen.', 'Innerste Muskellage, nur im Magen vorhanden.', 'Mittlere, kräftige Muskellage.')
s('magendruese', 'Magendrüse', 'Glandula gastrica propria', 'Belegzellen etwa 20–25 µm',
  'Belegzellen sind groß, rosa gefärbt und voller Mitochondrien; sie pumpen Säure in feine Kanälchen. Hauptzellen sind durch ihr raues ER violett und speichern Pepsinogen in Körnchen. Erst die Säure macht daraus das Enzym Pepsin, das Eiweiß spaltet.',
  'Belegzellen bilden auch den Intrinsic Factor. Ohne ihn kann der Darm Vitamin B12 kaum aufnehmen.', [B+'547758/', OS+'23-4-the-stomach', MI],
  'Säurebildende Zelle mit Kern in der Mitte.', 'Verästelter Spalt, in den die Säure gepumpt wird.', 'Liefern die viele Energie für die Säurepumpen.', 'Enzymbildende Zelle mit dunkler Basis.', 'Speicher der Enzymvorstufe.', 'Enger Hohlraum, durch den der Magensaft abfließt.', 'Bringt Sauerstoff und nimmt Bikarbonat auf.')
s('dickdarm', 'Dickdarmwand', 'Colon', 'Schleimhaut etwa 0,5 mm dick',
  'Im Dickdarm gibt es keine Zotten, sondern nur gerade, dicht stehende Krypten mit vielen Becherzellen. Hier werden vor allem Wasser und Salze aufgenommen. Die äußere Längsmuskulatur ist am Kolon zu drei Bändern zusammengerafft; am Mastdarm bildet sie eine geschlossene Lage.',
  'Die drei Muskelbänder sind kürzer als der Darm und raffen ihn zu den typischen Ausbuchtungen.', [OS+'23-5-the-small-and-large-intestines', SIU+'colon.htm'],
  'Anders als im Dünndarm ohne Zotten.', 'Gerader Schlauch, an dessen Grund sich Zellen teilen.', 'Bilden Schleim, der den Stuhl gleiten lässt.', 'Ansammlung von Abwehrzellen.', 'Dünne Muskellage der Schleimhaut.', 'Bindegewebe mit Gefäßen.', 'Schnürt den Darm ein und mischt den Inhalt.', 'Steuert die Bewegung (Plexus myentericus).', 'Eines von drei Längsbändern des Kolons.')
s('krypte', 'Darmkrypten im Querschnitt', 'Cryptae intestinales', 'etwa 60–100 µm Durchmesser',
  'Quer geschnitten sehen die Krypten wie kleine Ringe aus. Helle Becherzellen wechseln sich mit schlanken Zellen ab, die Wasser und Salze aufnehmen. Das Bindegewebe dazwischen ist voller Abwehrzellen.',
  'Das Darmepithel erneuert sich etwa alle drei bis fünf Tage.', [SIU+'colon.htm', OS+'23-5-the-small-and-large-intestines'],
  'Hohlraum, der zur Darmoberfläche führt.', 'Der Schleim füllt den oberen Teil der Zelle.', 'Nimmt Wasser und Salze auf.', 'Liegen an der Basis der Zellen.', 'Gibt Antikörper ab, vor allem IgA.', 'Überwachen die Schleimhaut.', 'Nimmt das Wasser ins Blut auf.', 'Lockeres Bindegewebe zwischen den Krypten.')
s('appendix', 'Wurmfortsatz im Querschnitt', 'Appendix vermiformis', 'etwa 6–8 mm Durchmesser',
  'Der Wurmfortsatz ist wie der Dickdarm gebaut, hat aber viel mehr Abwehrgewebe. Rund um die enge Lichtung liegen viele Lymphfollikel, oft mit hellem Keimzentrum. Die Muskelwand besteht aus einer Ring- und einer geschlossenen Längslage.',
  'Das viele Abwehrgewebe ist bei Kindern und Jugendlichen am stärksten und bildet sich später zurück.', [AT, OS+'23-5-the-small-and-large-intestines'],
  'Eng und oft mit Schleim oder Stuhlresten gefüllt.', 'Schläuche wie im Dickdarm, aber weniger dicht.', 'Ansammlung von B-Lymphozyten.', 'Hier vermehren sich aktivierte B-Zellen.', 'Bindegewebe mit Gefäßen und Fett.', 'Kräftige innere Muskellage.', 'Führt die Blutgefäße heran.')
s('gallenblase', 'Wand der Gallenblase', 'Vesica biliaris', 'Wand etwa 2–3 mm dick',
  'Die Schleimhaut bildet unregelmäßige Falten mit einem einschichtigen, hohen Epithel. Es entzieht der Galle Wasser und dickt sie ein. Eine Submukosa und eine Muscularis mucosae fehlen; unter der Schleimhaut liegt gleich ein Geflecht aus glatter Muskulatur.',
  'Nach einer fetten Mahlzeit gibt das Hormon Cholezystokinin das Signal, die Gallenblase zu entleeren.', [B+'459288/', AT],
  'Gelbgrüne Flüssigkeit, die bei der Fettverdauung hilft.', 'Glättet sich, wenn die Gallenblase gefüllt ist.', 'Nimmt Wasser und Salze auf.', 'Lockeres Bindegewebe der Falten.', 'Ausstülpung der Schleimhaut in die Muskulatur; häufig, aber nicht bei jedem Menschen.', 'Presst die Galle in den Gallengang.', 'Zur Leber hin mit deren Kapsel verwachsen.')
s('pankreas', 'Bauchspeicheldrüse', 'Pancreas', 'Inseln etwa 0,1–0,2 mm',
  'Der größte Teil besteht aus Drüsenbeeren (Azini), die Verdauungsenzyme bilden. Dazwischen liegen helle Zellhaufen, die Langerhans-Inseln. Sie geben Hormone wie Insulin und Glukagon direkt ins Blut ab.',
  'Die Inseln machen nur etwa 1 bis 2 Prozent des Organs aus, sind aber rund eine Million.', [B+'532912/', P+'7565096/', SIU+'glands.htm'],
  'Rundlicher Haufen hormonbildender Zellen.', 'Senken den Blutzucker.', 'Heben den Blutzucker. Beim Menschen liegen sie zwischen den Beta-Zellen verteilt.', 'Nimmt die Hormone auf.', 'Beere aus enzymbildenden Zellen.', 'Speicher der Enzymvorstufen.', 'Leitet den Bauchspeichel Richtung Zwölffingerdarm.', 'Bringt das Blut zu Inseln und Drüsen.')
s('azinus', 'Drüsenbeere der Bauchspeicheldrüse', 'Acinus pancreaticus', 'etwa 30–40 µm',
  'Keilförmige Zellen stehen um eine winzige Lichtung. Unten liegen Kern und viel raues ER, oben die Körnchen mit Enzymvorstufen. In der Mitte sieht man oft helle Kerne: Hier beginnt schon der Ausführungsgang.',
  'Die Enzyme werden als unwirksame Vorstufen abgegeben, damit sich die Drüse nicht selbst verdaut.', [B+'532912/', 'https://www.columbia.edu/itc/hs/medical/sbpm_histology_2009/lab/lab14_pancreas.html', 'https://vivo.colostate.edu/hbooks/pathphys/digestion/pancreas/histo_exo.html'],
  'Bildet Enzyme für Eiweiß, Fett und Stärke.', 'Wandern zur Lichtung und werden dort entleert.', 'Rund, liegt nahe der Zellbasis.', 'Stellt große Mengen Enzyme her, färbt die Basis dunkel.', 'Erste Zelle des Gangsystems, mitten im Azinus.', 'Sehr enger Hohlraum.', 'Versorgt die Drüsenzellen.')
s('milz', 'Milzgewebe', 'Splen', 'weiße Pulpa als Punkte unter 1 mm',
  'Die rote Pulpa filtert das Blut und baut alte rote Blutkörperchen ab. Darin liegen helle Inseln aus Lymphozyten, die weiße Pulpa, die das Blut auf Erreger überwacht. Eine Kapsel mit Balken gibt dem weichen Organ Halt.',
  'Das gesamte Blut fließt viele Male am Tag durch die Milz.', [B+'482235/', 'https://histology.oit.duke.edu/MBS/SysSci/SS-Lymphatic/SS-Lymphatic.html'],
  'Dünne Bindegewebshülle.', 'Führen größere Gefäße in das Organ.', 'Abwehrgewebe um eine kleine Arterie.', 'Heller Kern, in dem sich B-Zellen vermehren.', 'Kleine Arterie, die durch die weiße Pulpa zieht.', 'Grenze, an der Blut und Abwehrzellen zusammentreffen.', 'Blutfilter aus Sinus und Pulpasträngen.', 'Weites Blutgefäß mit durchlässiger Wand.')
s('pulpa', 'Rote Pulpa der Milz', 'Pulpa rubra', 'Sinus etwa 20–40 µm weit',
  'Rote Blutkörperchen müssen sich aus den Pulpasträngen durch enge Spalten in die Sinus zwängen. Junge, biegsame Zellen schaffen das. Alte und starre bleiben hängen und werden von Makrophagen gefressen.',
  'Das Eisen aus abgebauten Blutkörperchen wird gesammelt und für neue wiederverwendet.', [B+'482235/', 'https://histology.oit.duke.edu/MBS/SysSci/SS-Lymphatic/SS-Lymphatic.html'],
  'Weiter Blutraum mit Spalten in der Wand.', 'Längliche Zellen, die wie Fassdauben nebeneinander liegen.', 'Schwammiges Gewebe zwischen den Sinus.', 'Fresszelle, die alte Blutzellen abbaut.', 'Wird im Inneren der Fresszelle zerlegt.', 'Fließt im Sinus weiter, wenn es biegsam genug ist.', 'Abwehrzelle auf der Durchreise.')
s('harnleiter', 'Harnleiter im Querschnitt', 'Ureter', 'etwa 3–5 mm Durchmesser',
  'Der leere Harnleiter hat eine sternförmige Lichtung, die sich beim Durchfluss weitet. Innen liegt Übergangsepithel, außen glatte Muskulatur, die den Urin in Wellen zur Blase schiebt. Im unteren Drittel kommt eine dritte, äußere Längslage dazu.',
  'Die Muskellagen sind umgekehrt angeordnet wie im Darm: innen längs, außen ringförmig.', [B+'532980/', OS+'25-2-gross-anatomy-of-urine-transport'],
  'Faltet sich im leeren Zustand zusammen.', 'Dehnbar und dicht gegen Urin.', 'Bindegewebe, das die Falten bildet.', 'Verkürzt den Harnleiter abschnittsweise.', 'Schnürt ihn ein und treibt den Urin weiter.', 'Befestigt den Harnleiter in der Umgebung.', 'Liegen in der Adventitia.')
s('harnblase', 'Wand der Harnblase', 'Vesica urinaria', 'leer etwa 3–5 mm dick, gedehnt dünner',
  'Innen liegt dehnbares Übergangsepithel, darunter Bindegewebe und ein kräftiges Geflecht aus glatter Muskulatur. Beim Füllen glätten sich die Falten und das Epithel wird flacher. Beim Wasserlassen zieht sich die ganze Muskelwand zusammen.',
  'Harndrang spürt man meist ab etwa 150 bis 300 Millilitern.', [B+'540963/', OS+'25-2-gross-anatomy-of-urine-transport'],
  'Wird hier gesammelt, bis die Blase entleert wird.', 'Passt sich der Füllung an.', 'Bindegewebe unter dem Epithel.', 'Versorgt Schleimhaut und Muskel.', 'Muskelbündel in allen Richtungen.', 'Polstert die Blase im Becken.')
s('urothel', 'Übergangsepithel (Urothel)', 'Urothelium', 'leer etwa 5–7 Zelllagen',
  'Große Deckzellen schützen das Gewebe vor dem Urin. Ihre Oberfläche ist mit Eiweißplatten, den Uroplakinen, verstärkt. In Bläschen halten sie zusätzliche Membran bereit, die beim Dehnen eingebaut wird. Dann wird das Epithel flacher.',
  'Deckzellen haben oft zwei Zellkerne.', [B+'540963/', B+'532980/'],
  'Größte Zelle, überdeckt mehrere darunterliegende.', 'Häufig in Deckzellen.', 'Macht die Oberfläche fest und dicht.', 'Schließt den Spalt zwischen den Deckzellen.', 'Mittlere, birnenförmige Zellen.', 'Unterste Lage, sorgt für Nachschub.', 'Bindegewebe unter dem Epithel.', 'Versorgt das Epithel von unten.')
s('nebenniere', 'Nebenniere', 'Glandula suprarenalis', 'Rinde etwa 1–2 mm dick',
  'Die Rinde besteht aus drei Zonen, die verschiedene Hormone bilden: außen Aldosteron, in der Mitte Kortisol, innen männliche Geschlechtshormone. Ganz innen liegt das Mark, das bei Stress Adrenalin und Noradrenalin ausschüttet.',
  'Rinde und Mark haben verschiedene Herkunft: Das Mark stammt wie Nervengewebe aus der Neuralleiste.', ['https://www.ncbi.nlm.nih.gov/books/NBK278945/', 'https://ntp.niehs.nih.gov/sites/default/files/2025-03/mar2025-us_atlas-adrenal-gland-final.pdf', DU+'Endocrine/Endocrine.html'],
  'Bindegewebshülle des Organs.', 'Zellknäuel, bilden Aldosteron für den Salzhaushalt.', 'Gerade Zellsäulen voller Fetttröpfchen, bilden Kortisol.', 'Netz aus Zellsträngen, bildet Androgene.', 'Bildet Adrenalin und Noradrenalin.', 'Sammelt das Blut mit den Hormonen.', 'Zieht zwischen den Zellsäulen nach innen.')
s('thymus', 'Thymus', 'Thymus', 'Läppchen etwa 0,5–2 mm',
  'Im Thymus lernen T-Lymphozyten, fremd und eigen zu unterscheiden. Die dunkle Rinde ist dicht mit jungen Zellen gefüllt. Im helleren Mark liegen reifere Zellen und die geschichteten Hassall-Körperchen. Gezeigt ist jugendliches Gewebe.',
  'Nach der Pubertät wird der Thymus nach und nach durch Fettgewebe ersetzt.', [B+'539748/', 'https://histology.oit.duke.edu/MBS/SysSci/SS-Lymphatic/SS-Lymphatic.html'],
  'Teilt das Organ in Läppchen.', 'Dicht gepackte, junge T-Zellen.', 'Hellerer Bereich mit reiferen T-Zellen.', 'Zwiebelschalenartig geschichtete Epithelzellen, nur im Mark.', 'Einheit aus Rinde und Mark.', 'Nimmt mit dem Alter stark zu.', 'Verläuft in den Septen.')
s('lymphknoten', 'Lymphknoten', 'Nodus lymphoideus', 'meist unter 1 cm',
  'Lymphe fließt über mehrere Gefäße hinein, sickert durch den Knoten und verlässt ihn an einer Stelle, dem Hilum. Unterwegs prüfen Abwehrzellen sie auf Erreger. Außen liegen Follikel mit B-Zellen, weiter innen die Zone der T-Zellen.',
  'Der Körper hat mehrere Hundert Lymphknoten.', [B+'557717/', B+'559053/'],
  'Bringt Lymphe aus dem Gewebe.', 'Bindegewebshülle.', 'Hier verteilt sich die Lymphe zuerst.', 'Bereich der B-Zellen.', 'Hier vermehren sich B-Zellen nach Kontakt mit einem Erreger.', 'Bereich der T-Zellen.', 'Stränge mit Plasmazellen, dazwischen Marksinus.', 'Führt die gefilterte Lymphe am Hilum ab.', 'Treten am Hilum ein und aus.')
s('follikel', 'Lymphfollikel', 'Nodulus lymphoideus secundarius', 'etwa 0,3–0,5 mm',
  'Im Keimzentrum verbessern B-Zellen ihre Antikörper. In der dunklen Zone teilen sie sich schnell, in der hellen Zone werden die am besten passenden ausgewählt. Außen herum liegt ein Mantel aus ruhenden B-Zellen.',
  'Viele B-Zellen bestehen die Auswahl nicht. Fresszellen räumen ihre Reste weg.', [B+'557717/', B+'559053/'],
  'Kappe aus kleinen, dunklen Zellen.', 'Hier werden B-Zellen auf ihre Passung geprüft.', 'Hier teilen sich die B-Zellen.', 'Nimmt abgestorbene B-Zellen auf.', 'Zeigt den B-Zellen Bruchstücke der Erreger.', 'Nachbarbereich mit T-Zellen.', 'Durch ihre Wand wandern Lymphozyten aus dem Blut ein.')
s('tonsille', 'Gaumenmandel', 'Tonsilla palatina', 'Ausschnitt etwa 6 mm breit',
  'Das Plattenepithel der Mundhöhle senkt sich in tiefe Krypten ein. Rundherum liegen Lymphfollikel dicht an dicht. So kommt das Abwehrgewebe früh mit Erregern aus Nahrung und Atemluft in Berührung.',
  'Eine Gaumenmandel hat etwa 15 Krypten, die ihre Oberfläche stark vergrößern.', [B+'538296/', 'https://histologylab.ctl.columbia.edu/lab08/tonsils', SIU+'oralcav.htm'],
  'Dasselbe Epithel wie im Mund.', 'Tiefe Einsenkung, in der sich abgeschilferte Zellen sammeln.', 'Ansammlung von B-Zellen.', 'Heller Bereich mit teilenden B-Zellen.', 'Dicht mit Lymphozyten gefüllt.', 'Trennt die Mandel von der Muskulatur.', 'Quergestreifte Muskulatur der Rachenwand.')
s('speichel', 'Speicheldrüse', 'Glandula salivaria', 'Endstücke etwa 40 µm',
  'Dunkle, seröse Endstücke geben dünnen, enzymreichen Speichel ab, helle, muköse Endstücke zähen Schleim. Gezeigt ist eine gemischte Drüse wie die Unterkieferdrüse. Die Ohrspeicheldrüse ist fast rein serös, die Unterzungendrüse überwiegend mukös.',
  'Am Tag entstehen etwa 0,5 bis 1,5 Liter Speichel.', [B+'551688/', B+'542251/', SIU+'glands.htm'],
  'Bildet dünnflüssigen Speichel mit Amylase.', 'Bildet zähen Schleim.', 'Presst das Endstück aus.', 'Entzieht dem Speichel Kochsalz.', 'Falten der Zellmembran mit vielen Mitochondrien.', 'Leitet den Speichel zur Mundhöhle.', 'Versorgt das Drüsengewebe.')
s('schilddruese', 'Schilddrüse', 'Glandula thyroidea', 'Follikel meist 0,05–0,5 mm',
  'Die Schilddrüse besteht aus Bläschen, den Follikeln. In ihrem Inneren speichert ein zähes Kolloid das Eiweiß Thyreoglobulin mit den Vorstufen der Hormone. Bei Bedarf holen die Wandzellen es zurück und geben T3 und T4 ins Blut ab.',
  'Als einzige Hormondrüse lagert sie ihren Vorrat außerhalb der Zellen, genug für Wochen.', [B+'551659/', DU+'Endocrine/Endocrine.html'],
  'Bläschen, Grundeinheit der Drüse.', 'Hormonspeicher.', 'Flach in Ruhe, hoch bei starker Tätigkeit.', 'Hier wird Kolloid zurück in die Zelle geholt.', 'Bilden Calcitonin und liegen am Follikelrand.', 'Nimmt die Hormone auf.', 'Trennt die Follikel.')
s('nebenschild', 'Nebenschilddrüse', 'Glandula parathyroidea', 'Drüse etwa 5 mm, Zellen 5–10 µm',
  'Dicht gepackte kleine Hauptzellen bilden das Parathormon. Es hebt den Kalziumspiegel im Blut. Dazwischen liegen größere, rosafarbene oxyphile Zellen, deren Aufgabe nicht sicher geklärt ist, und beim Erwachsenen Fettzellen.',
  'Die meisten Menschen haben vier Nebenschilddrüsen.', [B+'546596/', DU+'Endocrine/Endocrine.html'],
  'Reagieren sehr empfindlich auf den Kalziumspiegel.', 'Größer und voller Mitochondrien; nehmen mit dem Alter zu.', 'Werden mit dem Alter mehr.', 'Nimmt das Parathormon auf.')
s('hypophyse', 'Hirnanhangsdrüse', 'Hypophysis', 'etwa 1–1,5 cm breit',
  'Der Vorderlappen ist eine echte Drüse, der Hinterlappen ein Teil des Gehirns. Vorne bilden verschieden färbbare Zellen sechs Haupthormone, gesteuert über ein eigenes Gefäßsystem. Hinten werden nur Hormone gespeichert, die im Hypothalamus entstanden sind.',
  'Sie wiegt nur etwa ein halbes Gramm und steuert viele andere Hormondrüsen.', [B+'551529/', DU+'Endocrine/Endocrine.html'],
  'Drüsengewebe mit verschiedenen Hormonzellen.', 'Bilden Wachstumshormon und Prolaktin.', 'Bilden TSH, ACTH, FSH und LH.', 'Beim Menschen nur schmal, oft mit kleinen Zysten.', 'Nervenfasern, die Oxytocin und ADH abgeben.', 'Verbindet die Drüse mit dem Hypothalamus.', 'Bringt Steuerhormone direkt zum Vorderlappen.', 'Schützende Mulde im Keilbein.')

s('sehne', 'Sehne oder Band', 'Tendo, Ligamentum', 'Faserbündel etwa 0,15–0,5 mm',
  'Fast alles besteht aus Kollagenfasern, die parallel in Zugrichtung liegen und in Ruhe leicht gewellt sind. Zwischen ihnen reihen sich schmale Zellen. Bänder sind gleich aufgebaut, ihre Fasern liegen nur etwas weniger regelmäßig.',
  'Die leichte Wellung streckt sich zuerst, dadurch federt die Sehne den ersten Zug ab.', [P+'4507431/', OS+'4-3-connective-tissue-supports-and-protects'],
  'Von lockerem Bindegewebe umhülltes Bündel.', 'Besteht aus vielen Fibrillen.', 'Flache Zellen in Reihen, erhalten das Kollagen.', 'Lässt die Bündel aneinander gleiten.', 'Nur wenige, daher heilen Sehnen langsam.')
s('fibrille', 'Kollagenfibrillen', 'Fibrillae collageni', 'wenige bis etwa 500 nm dick',
  'Jede Fibrille ist ein Bündel versetzt angeordneter Kollagenmoleküle. Durch den Versatz entsteht im Elektronenmikroskop eine Querstreifung, die sich alle 67 Nanometer wiederholt. Dünne und dicke Fibrillen liegen gemischt nebeneinander.',
  'Kollagen ist das häufigste Eiweiß im menschlichen Körper.', [P+'4507431/'],
  'Zugfestes Seil aus Kollagenmolekülen.', 'Zeigt den regelmäßigen Versatz der Moleküle.', 'Halten Abstand und Zusammenhalt zwischen den Fibrillen.', 'Dünne Fibrillen füllen die Lücken.')
s('faszie', 'Faszie', 'Fascia', 'meist unter 1 bis wenige mm dick',
  'Faszien sind feste Hüllen aus Kollagen. Die Fasern liegen in Lagen mit wechselnder Richtung. Dazwischen sorgt eine dünne, lockere Schicht dafür, dass die Lagen gegeneinander gleiten. Die Hülle überträgt Zug und trennt Muskeln voneinander.',
  'Faszien enthalten viele Nervenendigungen und können selbst schmerzen.', [B+'568725/'],
  'Gleitschicht mit viel Wasser und Hyaluronsäure.', 'Fasern in der Bildebene.', 'Fasern, die auf den Betrachter zulaufen.', 'Bildet und erneuert Kollagen.', 'Ziehen durch die Faszie hindurch.', 'Wird von der Faszie umhüllt.')
s('bandscheibe', 'Bandscheibe', 'Discus intervertebralis', 'an der Lende etwa 1 cm hoch',
  'Ein weicher, wasserreicher Gallertkern liegt in einem festen Faserring aus vielen Lagen. In jeder Lage verlaufen die Fasern schräg, in der nächsten entgegengesetzt. So hält die Scheibe Druck und Drehung aus.',
  'Über den Tag verlieren die Bandscheiben Wasser. Abends ist man etwa 1 bis 2 Zentimeter kleiner als morgens.', [B+'470583/'],
  'Knochen mit schwammartigem Inneren.', 'Dünne Knorpelschicht, über die die Scheibe ernährt wird.', 'Hält den Kern in der Mitte.', 'Etwa 15 bis 25 Lagen mit wechselnder Faserrichtung.', 'Verteilt den Druck gleichmäßig.', 'Übergang zum Kern mit mehr Knorpelanteil.')
s('faserknorpel', 'Faserknorpel', 'Cartilago fibrosa', 'Zellen etwa 10–15 µm',
  'Faserknorpel ist eine Mischung aus Sehne und Knorpel. Dicke Bündel aus Kollagen Typ I halten Zug aus, dazwischen liegen Knorpelzellen in kurzen Reihen. Man findet ihn in Bandscheiben, Menisken und der Schambeinfuge.',
  'Anders als hyaliner Knorpel hat er keine eigene Knorpelhaut.', [OS+'4-3-connective-tissue-supports-and-protects', B+'470583/', B+'557576/'],
  'Zugfeste Bündel in der Bildebene.', 'Dieselben Fasern, in anderer Richtung geschnitten.', 'Liegen hintereinander zwischen den Fasern.', 'Schmaler Saum aus Grundsubstanz um die Zellen.', 'Hier wechselt die Faserrichtung.')
s('synovia', 'Gelenkinnenhaut', 'Membrana synovialis', 'Deckschicht 1–4 Zellen dick',
  'Eine dünne Zellschicht ohne Basalmembran kleidet Gelenke, Schleimbeutel und Sehnenscheiden aus. Sie bildet die Gelenkschmiere und nimmt Abrieb auf. Darunter liegt lockeres, gut durchblutetes Gewebe, außen die feste Kapsel.',
  'Ein gesundes Kniegelenk enthält nur wenige Milliliter Gelenkflüssigkeit.', [P+'3263506/'],
  'Schmiert und ernährt den Knorpel.', 'Fingerförmige Falte, vergrößert die Oberfläche.', 'Nimmt Abrieb und Zellreste auf.', 'Bildet Hyaluronsäure und Lubricin.', 'Liefert die Flüssigkeit aus dem Blut.', 'Polstert und lässt die Innenhaut gleiten.', 'Gibt dem Gelenk Halt.')
s('serosa', 'Glatte Hülle (Serosa)', 'Tunica serosa', 'Zellen etwa 25 µm breit',
  'Bauchfell, Brustfell und Herzbeutel sind innen mit einer einzigen Lage flacher Mesothelzellen überzogen. Kleine Fortsätze halten einen Flüssigkeitsfilm fest, sodass die Organe reibungsarm aneinander gleiten.',
  'Zwischen den beiden Blättern des Brustfells liegen normalerweise nur wenige Milliliter Flüssigkeit.', ['https://onlinelibrary.wiley.com/doi/full/10.1046/j.1440-1843.2002.00404.x'],
  'Lässt die Organe gleiten.', 'Flache Zelle, die den Hohlraum auskleidet.', 'Feine Fortsätze, die den Film festhalten.', 'Unterlage der Mesothelzellen.', 'Lockere Schicht unter dem Epithel.', 'Lassen die Hülle mitdehnen.', 'Bildet zusammen mit dem Mesothel die Flüssigkeit.', 'Führt überschüssige Flüssigkeit ab.')
s('fettgewebe', 'Fettgewebe', 'Textus adiposus', 'Fettzellen etwa 50–150 µm',
  'Jede Fettzelle ist fast ganz von einem einzigen Fetttropfen ausgefüllt. Kern und Zellplasma sind an den Rand gedrückt. Im üblichen Präparat ist das Fett herausgelöst, deshalb wirken die Zellen leer.',
  'Fettgewebe ist auch eine Hormondrüse: Es bildet zum Beispiel Leptin, das dem Gehirn den Füllstand meldet.', ['https://histology.leeds.ac.uk/home/tissue_types/connective/connective_adipocyte', OS+'4-3-connective-tissue-supports-and-protects'],
  'Speichert Energie und polstert.', 'Besteht aus Triglyzeriden.', 'Durch den Tropfen platt gedrückt.', 'Jede Fettzelle grenzt an mindestens eine Kapillare.')
s('dura', 'Hirnhäute', 'Meninges', 'harte Hirnhaut etwa 0,5–1 mm dick',
  'Unter dem Schädelknochen liegen drei Häute: die feste Dura mater aus zwei Blättern, die zarte Arachnoidea und die Pia mater, die dem Gehirn direkt aufliegt. Zwischen Arachnoidea und Pia fließt der Liquor, der das Gehirn polstert.',
  'Das Gehirn selbst spürt keinen Schmerz, die Dura dagegen schon.', [B+'545301/'],
  'Innere Tafel des Schädeldachs.', 'Mit dem Knochen verwachsen.', 'Liegt dem Gehirn zugewandt.', 'Versorgt Dura und Knochen; verletzt droht eine Blutung.', 'Lockere Zellschicht, die leicht aufreißt.', 'Zarte Haut mit feinen Bälkchen.', 'Gefüllt mit Hirnwasser, enthält die großen Hirngefäße.', 'Folgt jeder Furche des Gehirns.', 'Oberste Schicht des Gehirns.')
s('zahn', 'Zahn im Längsschnitt', 'Dens', 'etwa 2 cm lang',
  'Außen schützt der harte Schmelz die Krone, darunter liegt das Zahnbein. Innen sitzt das weiche Zahnmark mit Gefäßen und Nerven. Die Wurzel ist mit Zement überzogen und hängt an feinen Fasern im Kieferknochen.',
  'Zahnschmelz ist die härteste Substanz im Körper. Er kann nicht nachwachsen, weil die Zellen, die ihn bilden, beim Durchbruch verloren gehen.', [B+'572055/', B+'537112/'],
  'Fast nur Mineral, ohne lebende Zellen.', 'Von feinen Kanälchen durchzogen und empfindlich.', 'Weiches Gewebe mit Nerv und Gefäßen.', 'Knochenähnliche Schicht auf der Wurzel.', 'Fasern, an denen der Zahn federnd aufgehängt ist.', 'Schleimhaut, die den Zahnhals abdichtet.', 'Bildet das Zahnfach.', 'Treten an der Wurzelspitze ein.')
s('zahnhart', 'Grenze von Schmelz und Zahnbein', 'Enamelum et dentinum', 'Kanälchen etwa 1–3 µm weit',
  'Der Schmelz besteht aus langen Prismen, dicht gepackt aus Mineralkristallen. Im Zahnbein laufen feine Kanälchen zum Zahnmark. In ihnen stecken Fortsätze der Odontoblasten, der Zellen, die das Zahnbein bilden.',
  'Bewegt sich Flüssigkeit in den Kanälchen, etwa bei Kälte, meldet der Zahn Schmerz.', [B+'572055/', B+'537112/'],
  'Stäbe aus Mineral, etwa 5 µm dick.', 'Kalziumphosphat, gibt die Härte.', 'Wellige Grenze, verzahnt beide Schichten.', 'Ziehen vom Zahnmark nach außen.', 'Die Zelle selbst sitzt am Rand des Zahnmarks.', 'Mineral und Kollagen zwischen den Kanälchen.')
s('nervquer', 'Nerv im Querschnitt', 'Nervus periphericus', 'hier etwa 3 mm dick',
  'Ein Nerv ist wie ein Kabel gebaut. Viele Nervenfasern liegen zu Bündeln zusammen, jedes von einer dichten Hülle umgeben. Alle Bündel stecken in einer äußeren Hülle aus Bindegewebe, in der auch Blutgefäße und Fett liegen.',
  'Der dickste Nerv, der Ischiasnerv, ist etwa so dick wie ein Finger.', [OS+'13-4-the-peripheral-nervous-system', B+'541009/'],
  'Äußere Hülle des ganzen Nervs.', 'Dichte Hülle um jedes Bündel, schützt vor Fremdstoffen.', 'Enthält Hunderte bis Tausende Fasern.', 'Zartes Bindegewebe um jede einzelne Faser.', 'Ernährt den Nerv.', 'Polstert die Bündel.')
s('nervfaser', 'Nervenfasern', 'Neurofibrae', 'etwa 1–20 µm dick',
  'Dicke Fasern sind von einer Markscheide umwickelt und leiten sehr schnell. Dünne, marklose Fasern liegen zu mehreren in Falten einer Schwann-Zelle und leiten langsam. In Gehirn und Rückenmark bilden Oligodendrozyten die Markscheiden, nicht Schwann-Zellen.',
  'Schnelle markhaltige Fasern leiten mit bis zu etwa 120 Metern pro Sekunde, marklose mit rund einem Meter.', [B+'541009/', B+'537273/', OS+'12-2-nervous-tissue'],
  'Leitet das elektrische Signal.', 'Viele Lagen Membran, isolieren die Faser.', 'Bildet im peripheren Nerv die Markscheide.', 'Mehrere dünne Fasern in einer Schwann-Zelle.', 'Füllt den Raum zwischen den Fasern.', 'Bildet das Kollagen.', 'Stützgerüst im Axon, bestimmt die Dicke.')
s('myelin', 'Markscheide', 'Myelinum', 'eine Wicklung etwa 12–18 nm',
  'Die Schwann-Zelle hat ihre Membran viele Male um das Axon gewickelt und dabei das Zellplasma herausgedrückt. Im Elektronenmikroskop wechseln dunkle und hellere Linien ab. Weil die Schicht fettreich ist, isoliert sie gut.',
  'Das Signal springt von einer Lücke der Markscheide zur nächsten, den Ranvier-Schnürringen.', [B+'541009/', B+'537273/'],
  'Äußerster Rand der Zelle.', 'Hier liegen die Innenseiten der Membran aneinander.', 'Hier liegen die Außenseiten aneinander.', 'Zwei Membranen, eng aufeinander.', 'Innerster Rest des Zellplasmas.', 'Hülle der Nervenfaser.', 'Schiene für den Transport im Axon.', 'Stützfäden im Axon.')
s('ganglion', 'Spinalganglion', 'Ganglion sensorium nervi spinalis', 'Nervenzellen etwa 20–100 µm',
  'Hier liegen die Zellkörper der Fühlnerven. Sie sind groß und rund, haben einen hellen Kern in der Mitte und sind von einem Kranz kleiner Satellitenzellen umgeben. Synapsen gibt es im Spinalganglion nicht. In vegetativen Ganglien sind die Zellen kleiner, liegen lockerer und tragen Synapsen.',
  'Die Faser einer solchen Zelle kann vom Rücken bis zur Zehe reichen und ist damit länger als einen Meter.', [OS+'13-4-the-peripheral-nervous-system', OS+'12-2-nervous-tissue'],
  'Rund und ohne Dendriten.', 'Heller Kern, dunkler Punkt in der Mitte.', 'Umhüllen und versorgen die Nervenzelle.', 'Raues ER, hier fein verteilt.', 'Sammelt sich mit dem Alter an.', 'Ziehen in Bündeln zwischen den Zellen hindurch.', 'Versorgt die Zellkörper.')
s('kleinhirn', 'Kleinhirnrinde', 'Cortex cerebelli', 'Rinde etwa 1 mm dick',
  'Die Rinde hat drei Schichten: außen die zellarme Molekularschicht, dann eine einzelne Reihe großer Purkinje-Zellen, innen die Körnerschicht mit dicht gepackten kleinen Nervenzellen. Sie stimmt Bewegungen fein ab und hält das Gleichgewicht.',
  'Im Kleinhirn liegen mehr Nervenzellen als im gesamten übrigen Gehirn, die meisten davon Körnerzellen.', [B+'545154/', OS+'13-2-the-central-nervous-system'],
  'Von der weichen Hirnhaut bedeckt.', 'Vor allem Fasern und Synapsen.', 'Fächerförmig verzweigt.', 'Einzige Zelle, die Signale aus der Rinde hinausschickt.', 'Dicht gepackte, kleine Zellen.', 'Ihre Fasern ziehen in die Molekularschicht.', 'Markhaltige Fasern zu und von der Rinde.')
s('purkinje', 'Purkinje-Zelle', 'Neuron purkinjense', 'Zellkörper etwa 25–40 µm',
  'Der flache Dendritenbaum steht wie ein Spalier in der Molekularschicht. Quer hindurch ziehen die Parallelfasern der Körnerzellen und bilden sehr viele Synapsen. Dazu kommt eine einzige Kletterfaser, die sich am Baum hochwindet.',
  'Eine Purkinje-Zelle empfängt Signale über mehr als 100 000 Synapsen.', [B+'545154/'],
  'Groß und birnenförmig.', 'Liegt in der Mitte der Zelle.', 'In einer Ebene ausgebreitet.', 'Kleine Vorsprünge, an denen die Synapsen sitzen.', 'Im Schnitt als Punkte getroffen.', 'Kommt aus dem unteren Olivenkern.', 'Hemmt die Kleinhirnkerne in der Tiefe.', 'Liegen unter der Purkinje-Zelle.')
s('rueckenmark', 'Rückenmark im Querschnitt', 'Medulla spinalis', 'etwa 1–1,4 cm breit',
  'Innen liegt schmetterlingsförmig die graue Substanz mit den Nervenzellen, außen die weiße Substanz mit den Leitungsbahnen. Hinten kommen Empfindungen an, vorne gehen die Befehle für die Muskeln ab.',
  'Das Rückenmark endet bei Erwachsenen etwa auf Höhe des ersten oder zweiten Lendenwirbels.', [OS+'13-2-the-central-nervous-system', B+'542179/'],
  'Hier kommen Signale von Haut und Organen an.', 'Hier liegen die Motoneurone.', 'Leitet feine Berührung und Lagesinn zum Gehirn.', 'Enthält auf- und absteigende Bahnen.', 'Enthält auf- und absteigende Bahnen.', 'Enger Kanal mit Liquor, beim Erwachsenen oft verschlossen.', 'Bringt Empfindungen zum Rückenmark.', 'Führt Befehle zu den Muskeln.', 'Umhüllt und polstert das Rückenmark.', 'Versorgt den vorderen Teil.')
s('motoneuron', 'Motorische Nervenzelle', 'Neuron motorium', 'Zellkörper bis etwa 100 µm',
  'Diese großen Zellen schicken ihr Axon direkt zu den Muskeln. Viel raues ER, als Nissl-Schollen sichtbar, stellt die nötigen Eiweiße her. Auf Zellkörper und Dendriten sitzen Tausende Synapsen, deren Signale zusammengezählt werden.',
  'Ein Motoneuron und alle Muskelfasern, die es steuert, heißen motorische Einheit.', [OS+'12-2-nervous-tissue', B+'542179/'],
  'Stoffwechselzentrum der Zelle.', 'Groß und hell mit deutlichem Kernkörperchen.', 'Stellen Eiweiße her; fehlen am Ansatz des Axons.', 'Empfängt Signale anderer Nervenzellen.', 'Kontaktstellen anderer Nervenzellen.', 'Leitet das Signal zum Muskel.', 'Beginnt kurz hinter dem Ansatz des Axons.', 'Stützen und versorgen die Nervenzelle.', 'Versorgt die Zelle mit Sauerstoff.')
s('schnecke', 'Schneckengang', 'Ductus cochlearis', 'eine Windung etwa 2 mm weit',
  'Jede Windung der Hörschnecke enthält drei flüssigkeitsgefüllte Räume. Oben und unten verläuft Perilymphe, dazwischen der dreieckige Schneckengang mit Endolymphe. Auf seinem Boden sitzt das Corti-Organ, das Schall in Nervensignale umsetzt.',
  'Hohe Töne werden am Anfang der Schnecke gehört, tiefe an der Spitze.', [DU+'EyeEar/Ear.html', INN, 'https://medcell.org/histology/sensory_systems_lab.php'],
  'Beginnt am ovalen Fenster.', 'Sehr dünne Trennwand.', 'Gefüllt mit kaliumreicher Endolymphe.', 'Endet am runden Fenster.', 'Eigentliches Hörorgan.', 'Liegt über den Haarzellen.', 'Bildet die Endolymphe.', 'Zellkörper des Hörnervs.', 'Eine der härtesten Knochenkapseln des Körpers.')
s('corti', 'Corti-Organ', 'Organum spirale', 'etwa 0,1 mm breit',
  'Schall lässt die Basilarmembran schwingen. Dabei werden die Härchen der Haarzellen gegen die Deckmembran abgebogen. Eine Reihe innerer Haarzellen meldet den Ton ans Gehirn, drei Reihen äußerer Haarzellen verstärken ihn.',
  'Ein Mensch hat pro Ohr nur etwa 3500 innere Haarzellen. Verlorene wachsen nicht nach.', [DU+'EyeEar/Ear.html', INN, 'https://medcell.org/histology/sensory_systems_lab.php'],
  'Gallertige Platte; die längsten Härchen der äußeren Haarzellen berühren sie.', 'Meldet den Schall an den Hörnerv.', 'Verkürzen sich im Takt und verstärken leise Töne.', 'Härchen, die auf Auslenkung reagieren.', 'Flüssigkeitsgefüllter Raum zwischen den Pfeilern.', 'Starre Stützen, die den Tunnel aufspannen.', 'Trägt eine äußere Haarzelle.', 'Schwingt je nach Tonhöhe an anderer Stelle.', 'Ziehen vor allem zu den inneren Haarzellen.')
s('haarzelle', 'Haarbündel einer Haarzelle', 'Stereocilia', 'wenige µm hoch',
  'Die Stereozilien stehen wie Orgelpfeifen in Reihen verschiedener Höhe. Feine Fäden verbinden die Spitze der kürzeren mit der nächsthöheren. Wird das Bündel gebogen, spannen sich die Fäden und öffnen Kanäle. So wird aus Bewegung ein elektrisches Signal.',
  'An der Hörschwelle bewegt sich das Haarbündel nur um rund einen Milliardstel Meter oder weniger.', [INN, DU+'EyeEar/Ear.html'],
  'Höchste Reihe.', 'Durch Fäden mit der höchsten Reihe verbunden.', 'An ihren Spitzen sitzen Ionenkanäle.', 'Zieht beim Biegen am Ionenkanal.', 'Fester Boden, in dem die Härchen verankert sind.', 'Liefern Energie direkt unter der Platte.', 'Trennt Endolymphe und Perilymphe.', 'Hält die Haarzelle an ihrem Platz.')
s('bogengang', 'Bogengang mit Sinnesleiste', 'Crista ampullaris', 'Ausschnitt etwa 1,7 mm breit',
  'In der Erweiterung jedes Bogengangs steht eine Leiste mit Haarzellen. Darauf sitzt eine Gallertkuppel. Dreht man den Kopf, bleibt die Flüssigkeit zurück und biegt die Kuppel samt Härchen. So spürt man Drehungen. In Utriculus und Sacculus liegen stattdessen flache Sinnesfelder mit kleinen Kristallen.',
  'Drei Bogengänge stehen ungefähr im rechten Winkel zueinander und erfassen so jede Drehrichtung.', [DU+'EyeEar/Ear.html', INN],
  'Schützende Hülle aus Knochen.', 'Schwimmt in Perilymphe.', 'Bleibt bei Drehung zurück.', 'Wird von der Strömung gebogen.', 'Wandeln die Biegung in ein Signal um.', 'Trägt die Sinneszellen und führt Nervenfasern.', 'Leitet das Signal zum Hirnstamm.')
s('trommelfell', 'Trommelfell', 'Membrana tympanica', 'etwa 0,1 mm dick',
  'Das Trommelfell hat drei Schichten: außen sehr dünne Haut, in der Mitte Kollagenfasern, innen die zarte Schleimhaut der Paukenhöhle. Die Fasern laufen außen strahlenförmig und innen ringförmig und halten die Haut gespannt.',
  'Es ist etwa 9 bis 10 Millimeter groß.', ['https://link.springer.com/chapter/10.1007/978-94-009-6598-0_1', 'https://www.frontiersin.org/journals/cell-and-developmental-biology/articles/10.3389/fcell.2021.720383/full', DU+'EyeEar/Ear.html'],
  'Von hier kommt der Schall.', 'Wächst nach außen und reinigt sich so selbst.', 'Ziehen vom Hammergriff zum Rand.', 'Laufen parallel zum Rand.', 'Eine einzige flache Zelllage.', 'Luftgefüllter Raum mit den Gehörknöchelchen.')
s('hornhaut', 'Hornhaut', 'Cornea', 'in der Mitte etwa 0,55 mm dick',
  'Die Hornhaut ist klar, weil sie keine Blutgefäße hat und ihre Kollagenfasern sehr regelmäßig liegen. Außen schützt ein Epithel, innen pumpt eine einzelne Zellschicht ständig Wasser heraus.',
  'Etwa zwei Drittel der Lichtbrechung im Auge leistet die Hornhaut, nicht die Linse.', [B+'470340/', 'https://eyewiki.aao.org/Basic_Histology_of_the_Eye_and_Accessory_Structures'],
  'Glättet die Oberfläche und bringt Sauerstoff.', 'Erneuert sich in etwa einer Woche.', 'Feste Schicht ohne Zellen, wächst nicht nach.', 'Etwa 90 Prozent der Dicke, viele Kollagenlagen.', 'Flache Zellen, die das Kollagen erhalten.', 'Unterlage des Endothels, wird mit dem Alter dicker.', 'Hält die Hornhaut trocken; verlorene Zellen wachsen kaum nach.', 'Gefüllt mit Kammerwasser.')
s('linse', 'Augenlinse', 'Lens', 'etwa 9–10 mm Durchmesser',
  'Die Linse besteht aus Schichten langer Zellen, die wie Zwiebelschalen übereinander liegen. Am Rand entstehen lebenslang neue. Die ältesten Fasern liegen im Kern und stammen aus der Zeit vor der Geburt. Zonulafasern halten die Linse und verändern ihre Form.',
  'Weil die Linse mit dem Alter steifer wird, brauchen viele Menschen ab etwa 45 Jahren eine Lesebrille.', [P+'5656279/', B+'544343/'],
  'Elastische Hülle.', 'Einzige Zelllage mit Zellteilung.', 'Jüngere, weichere Fasern.', 'Älteste, dichteste Fasern.', 'Hier stoßen die Faserenden Y-förmig zusammen.', 'Hier strecken sich Zellen zu neuen Fasern.', 'Verbinden die Linse mit dem Ziliarkörper.')
s('linsenfaser', 'Linsenfasern im Querschnitt', 'Fibrae lentis', 'etwa 10 µm breit, 2–4 µm dick',
  'Quer geschnitten sind die Fasern flache Sechsecke, die lückenlos aneinander passen. Reife Fasern haben weder Kern noch andere Organellen, die das Licht streuen würden. Sie sind mit klaren Eiweißen gefüllt.',
  'Diese Eiweiße werden im Kern der Linse nie erneuert und müssen ein Leben lang klar bleiben.', [P+'5656279/'],
  'Lange Zelle ohne Kern.', 'Gelöste Eiweiße, die das Licht brechen.', 'Hält die Fasern beim Verformen zusammen.', 'Verbinden die Zellen und verteilen Nährstoffe.')
s('iris', 'Regenbogenhaut', 'Iris', 'etwa 0,5 mm dick',
  'Die Iris ist die Blende des Auges. Ein ringförmiger Muskel am Rand verengt die Pupille, ein strahlenförmiger erweitert sie. Die Farbe hängt davon ab, wie viel Pigment im vorderen Bindegewebe liegt; hinten ist jede Iris fast schwarz.',
  'Blaue Augen enthalten kein blaues Pigment. Das Blau entsteht durch Streuung des Lichts.', [B+'544343/', 'https://eyewiki.aao.org/Basic_Histology_of_the_Eye_and_Accessory_Structures', DU+'EyeEar/Eye.html'],
  'Öffnung, durch die Licht ins Auge fällt.', 'Dichte Lage aus Bindegewebs- und Pigmentzellen.', 'Bestimmt die Augenfarbe.', 'Verengt die Pupille bei Licht.', 'Weitet die Pupille im Dunkeln.', 'Hält Streulicht zurück.', 'Dickwandig und leicht geschlängelt.', 'Liegt direkt hinter der Iris.')
s('vene', 'Vene im Schnitt', 'Vena', 'hier etwa 4 mm weit',
  'Venen haben eine weite Lichtung und eine dünne Wand mit wenig Muskulatur. Die äußere Bindegewebshülle ist meist die dickste Schicht. In Armen und Beinen verhindern Klappen, dass Blut zurückfließt. Große Venen wie die Hohlvenen haben kaum oder keine Klappen.',
  'In Ruhe befinden sich etwa zwei Drittel des Blutes in den Venen.', [B+'553217/', B+'554407/'],
  'Der Druck ist hier niedrig.', 'Zwei zarte Segel, die sich bei Rückfluss schließen.', 'Glatte innere Zellschicht.', 'Nur wenige Muskellagen.', 'Verankert die Vene im Gewebe.', 'Versorgt die Wand größerer Venen.', 'Umgibt die Vene.')
s('herzklappe', 'Segel einer Herzklappe', 'Valva cordis', 'meist unter 1 mm dick',
  'Das dünne Segel hat drei Lagen: eine feste aus Kollagen, eine weiche, stoßdämpfende in der Mitte und eine elastische. Beide Seiten sind mit Endothel überzogen. Gezeigt ist eine Taschenklappe; an den Segelklappen heißt die elastische Lage Atrialis und liegt zum Vorhof hin.',
  'Eine Herzklappe öffnet und schließt sich rund 100 000 Mal am Tag.', [P+'4209403/', B+'545143/'],
  'Glatte Oberfläche, an der kein Blut haften soll.', 'Trägt die Hauptlast bei geschlossener Klappe.', 'Dämpft Stöße.', 'Zieht das Segel in Form zurück.', 'Erhält und repariert das Gewebe.', 'Strömt bei jedem Schlag vorbei.')
s('zunge', 'Zungenoberfläche', 'Lingua', 'Ausschnitt etwa 5 mm breit',
  'Die Oberfläche trägt verschiedene Papillen. Fadenpapillen machen die Zunge rau und haben keine Geschmacksknospen. Pilz- und Wallpapillen tragen Knospen; bei den Wallpapillen sitzen sie im Graben. Im echten Gewebe liegen Fadenpapillen vorne und Wallpapillen hinten, hier stehen sie zur Übersicht nebeneinander.',
  'Wallpapillen gibt es nur etwa 8 bis 12, in einer V-förmigen Reihe am Zungengrund.', [SIU+'oralcav.htm', 'https://histology.leeds.ac.uk/home/oral/tongue', MI],
  'Verhornte Spitze, für die Reibung.', 'Rundlich, trägt einzelne Geschmacksknospen.', 'Groß und von einem Graben umgeben.', 'Hier sammeln sich gelöste Geschmacksstoffe.', 'Liegen in der Seitenwand der Papille.', 'Schützt die Zunge.', 'Spülen den Graben für neue Reize frei.', 'Bündel in drei Richtungen machen die Zunge so beweglich.')
s('geschmack', 'Geschmacksknospe', 'Caliculus gustatorius', 'etwa 50–80 µm hoch',
  'Rund 50 bis 100 schlanke Zellen stehen wie Orangenspalten zusammen. Ihre Spitzen ragen in eine kleine Pore, durch die gelöste Stoffe eindringen. Unten nehmen Nervenfasern das Signal auf. Die Einteilung in helle und dunkle Zellen ist eine Vereinfachung.',
  'Geschmackszellen leben nur etwa 10 Tage und werden ständig ersetzt.', [SIU+'oralcav.htm', MI, 'https://histology.leeds.ac.uk/home/oral/tongue'],
  'Öffnung zur Mundhöhle.', 'Tragen die Empfänger für Geschmacksstoffe.', 'Schlanke Zelle der Knospe.', 'Größere, blasse Zelle.', 'Länglich, in der unteren Hälfte.', 'Teilt sich und liefert Nachschub.', 'Leitet den Geschmack zum Hirnstamm.', 'Umgibt die Knospe.')
s('plexus', 'Adergeflecht', 'Plexus choroideus', 'Zotten etwa 0,1–0,2 mm',
  'Das Adergeflecht hängt in den Hirnkammern und bildet das Hirnwasser. Zotten mit weiten, durchlässigen Kapillaren sind von einer Lage dicht verbundener Zellen überzogen. Diese Zellen entscheiden, was aus dem Blut in den Liquor gelangt.',
  'Täglich entstehen etwa 500 Milliliter Liquor, obwohl nur rund 150 Milliliter Platz haben. Er wird also mehrmals am Tag erneuert.', [B+'538156/', 'http://link.springer.com/chapter/10.1007/978-981-97-9495-9_2'],
  'Umspült Gehirn und Rückenmark.', 'Würfelförmige Zellen mit dichten Verbindungen.', 'Vergrößert die Oberfläche zum Liquor.', 'Wand mit feinen Poren.', 'Lockeres Gewebe um die Gefäße.')

JS = "globalThis.document={createElement:()=>({getContext:()=>({})})};const o={};for(const[f,k]of[['szenen3.js','S3'],['szenen4.js','S4']]){const m=(await import('file://%s/js/'+f))[k];for(const n in m)o[n]=m[n].L.map(l=>l[0])}console.log(JSON.stringify(o))" % W
L = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', JS]))
assert set(L) == set(T), set(L) ^ set(T)
pfad = W+'/daten/inhalt.json'; D = json.load(open(pfad))
for n, e in T.items():
    assert len(L[n]) == len(e['i']), (n, len(L[n]), len(e['i']))
    e['i'] = dict(zip(L[n], e['i'])); assert e['q']; D[n] = e
json.dump(D, open(pfad, 'w'), ensure_ascii=False, indent=0)
print(len(T), 'Stufen eingetragen,', len(D), 'gesamt,', len({q for e in T.values() for q in e['q']}), 'Quellen')
