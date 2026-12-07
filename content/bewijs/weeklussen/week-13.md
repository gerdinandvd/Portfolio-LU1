---
title: Weeklus week 13 (23 - 27 nov)
slug: /bewijs/weeklussen/week-13
section: 3
series: weeklussen
label: Week 13
order: 13
aliases: ["weeklus week 13"]
---
# Weeklus week 13 (23 - 27 nov)

Ingevuld: vr 27 nov. Achteraf ingevuld: nee

Vorige week uitproberen: het gesprek halverwege met {{naam:4}} inplannen, een gesprek met {{naam:12}} over de koppeling met Entra, en beginnen aan het advies voor de organisatie. Gedaan: ja.

Het gesprek met {{naam:12}} was op maandag. Het gesprek halverwege met {{naam:4}} staat op donderdag 3 december om 15.30 uur. Van het advies staat een eerste versie.

## 1. Log

| Doel | Deze week | Bewijs |
| --- | --- | --- |
| [A Afstemmen](../peillussen/doel-a.md#peiling-2-week-12-het-verschil-met-week-8) | Afstemming {{naam:1}}: geen. Ma 23 nov gesprek met {{naam:12}} over de koppeling met Entra. We zetten een aantal mogelijkheden naast elkaar en keken hoe de organisatie nu met groepen in Entra werkt. Gekozen aanpak: dynamische groepen voor de groepen in Timebook, opgebouwd uit de vaste groepen die er al zijn. Gesprek halverwege met {{naam:4}} ingepland op do 3 dec, 15.30 uur | specs in Timebook |
| [B Inschatten](../peillussen/doel-b.md#peiling-2-week-12-het-verschil-met-week-8) | Voor het advies had ik input nodig van gebruikers die het prototype testen. Die gesprekken konden pas do en vr. Tot die tijd heb ik de code gerefactord en kleine dingen verbeterd. Eerste versie van het advies geschreven. Testen in de testomgeving lukte weer niet: de omgeving is nog niet klaar, de adviseur IT zet die klaar | eerste versie advies |
| [D AI-workflow](../peillussen/doel-d.md#peiling-2-week-12-het-verschil-met-week-8) | De nieuwe specs uit de gebruikersgesprekken en het Entra-gesprek voorgelegd aan Claude, met de bestaande specs als source of truth. Claude gaf terug waar een nieuwe spec botst met een oude, waar een gat ontstaat, wat inconsistent is en welk scenario mis kan gaan. Daar dacht ik eerst over na, daarna liet ik het bouwen | specs in Timebook |
| [C Perspectief](../peillussen/doel-c.md#peiling-2-week-12-het-verschil-met-week-8) | - | - |

## 2. Moment van de week

Raakt aan: doel B (inschatten).

### Wat er gebeurde

Om aan het advies te werken had ik input nodig van mensen die het programma zouden testen. Hun input wilde ik meenemen in het advies. Die gesprekken konden pas op donderdag en vrijdag.

Ik dacht: tot die tijd kan ik niet echt verder met het advies. Ik voelde me onrustig, omdat ik het gevoel had dat ik geen echte voortgang maakte. Ik ging de code refactoren en een paar dingen verbeteren. Dat had geen grote waarde. Het gevolg: de input kwam pas aan het eind van de week, en het advies is nog niet af. Als ik de testgesprekken eerder had gepland, vorige week al, dan had ik hun input eerder kunnen verwerken. Misschien was het advies dan wel af geweest.

### De ander en de tegenstem

Tegenstem: "Je kon het advies al beginnen met wat je wist uit de interviews. Op input wachten was een keuze."

## 3. Feedback

Op donderdag en vrijdag liet ik twee gebruikers het prototype testen: {{naam:10}} (Business Control) en {{naam:6}} (HR). Ik vroeg vooral of ze zien wat ze wensen en verwachten, en vroeg door als er een nieuwe spec naar boven kwam. Dat is de eerste feedback van de rol gebruiker. Het waren wel vragen over het product, niet over mijn eigen gedrag.

- Business Control: de grootste wens is een duidelijker weekoverzicht per code, met uren per dag en zichtbare opmerkingen.
- HR: de grootste wens is een completere en flexibelere export, met medewerker en opmerkingen, en ondersteuning voor einddatums van projecten en verschillende facturatiefrequenties.

In de [feedbacklog](../../feedback/feedbacklog.md): F-08 en F-09.

## 4. Volgende week

Uitproberen (wat, wanneer, met wie): volgende week snel afronden. Het advies af, de feedback van de gebruikers verwerkt en het prototype praktisch klaar. Het advies leg ik voor aan {{naam:4}} in het gesprek halverwege, do 3 dec.

Vraag die ik niet laat liggen (agenda volgende afstemming): wanneer is de testomgeving klaar? Die vraag leg ik voor aan de adviseur IT.

### Terugblik

Ik ben tevreden dat ik nuttige informatie kreeg uit het testen met de twee personen die ik kon spreken. Daarmee kon ik ook de flow van spec-driven development testen. Ik stelde nieuwe specs voor en kreeg van Claude veel punten terug: dit spreekt die spec tegen, hier ontstaat een gat, dit is inconsistent, hier kan iets misgaan in dit scenario. Daar kon ik over nadenken voordat ik het liet bouwen. Zonder de specs als source of truth had Claude gewoon mijn input gebouwd en zelf de beslissingen genomen.

Meer groei was mogelijk bij het plannen. Ik had vorige week al mensen moeten benaderen om te testen en feedback te geven. Dan was ik niet in het nauw gekomen op donderdag en vrijdag.
