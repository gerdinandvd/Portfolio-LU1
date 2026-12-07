---
title: Samenvatting werksessie over de gegevensset
slug: /bijlagen/onderzoek/werksessie-gegevens-samenvatting
section: bijlagen
folder: Onderzoek urenregistratie
order: 18
---
# Samenvatting werksessie over de gegevensset

- Gesprekspartners: {{naam:6}} (Manager HR), {{naam:10}} (businesscontroller) en {{naam:8}} (Manager Marketing)
- Wanneer: week 8 (21 oktober)
- Vorm: werksessie langs een gegevensoverzicht met MoSCoW-prioritering, opgenomen en getranscribeerd
- Fase in het onderzoek: fase 2, van beslissing naar vastlegging
- Leidraad: geen apart bestand. De sessie liep langs het gegevensoverzicht uit het onderzoek
- Bron: onderzoeksrepo urenregistratieoplossing, het gespreksverslag van de werksessie (transcript, niet overgenomen)
- Deze samenvatting schreef ik achteraf, in week 9, bij het overnemen in dit portfolio. De andere samenvattingen in deze map schreef ik binnen een dag na het gesprek

## Doel van de sessie

Per gegeven en functie bepalen we hoe belangrijk het is (must, should, could) en waar afdelingen verschillen.

## Rapportages en volledigheid

- Controleren of iedereen zijn uren heeft ingevuld: should, en must als de directie dat besluit. Onvolledige uren maken het kwartaaloverzicht misleidend. Niet-factureerbaar werk wordt nu niet altijd geregistreerd.
- Een overzicht per soort werk: should. Een koppeling aan tickets kan daarbij helpen.
- Intern werk en werk voor groepsbedrijven moeten te onderscheiden zijn. Vrijwel iedereen werkt voor meerdere bedrijven. Als de uren structureel worden bijgehouden, kun je ook jaren vergelijken.
- Projecten buiten de standaarddienstverlening moeten apart herkenbaar zijn, ook voor de facturatie.
- Bij de kostenverdeling over bedrijfsonderdelen verschillen de afdelingen. Bij Marketing zit achter een uur soms een verdeelsleutel. HR wil vooral toetsen of de vaste verdeling nog ongeveer klopt.

## Facturatie en correcties

- Zien of uren al gefactureerd zijn, is vooral een controlestap. Die is nodig als iemand later nog uren voor een eerdere maand registreert.
- Wijzigen na het afsluiten. Wanneer worden uren definitief, per dag of per week? En wie mag daarna nog iets wijzigen? Ik bracht in dat medewerkers onjuiste persoonsgegevens moeten kunnen laten rectificeren. Dat betekent niet dat iemand een afgesloten registratie onbeperkt mag overschrijven. Correcties, historie, autorisatie en audittrail moeten juridisch en functioneel nog worden uitgezocht. Voorlopig een could.
- {{naam:10}} vertelde hoe het bij een vorige werkgever ging. De uren waren de basis voor alles, en crediteren liep via aangepaste uren. De vraag is of wij zo'n geïntegreerd proces willen, of de uren vooral voor intern inzicht gebruiken.
- Het facturatieoverzicht nabewerken: {{naam:8}} doet dat nu en vindt het prettig. Het risico is dat de registratie en de factuur gaan verschillen. {{naam:10}} corrigeert liever in de bron. Voor een eerste versie wordt nabewerking latere functionaliteit.
- Een registratie heeft de status concept, ingediend of akkoord. Een manager moet een registratie kunnen terugsturen. AI kan helpen afwijkingen te signaleren.

## Gegevens per urenregel

- Wie, datum en duur. De invuller is verantwoordelijk voor de registratie; een manager beheert de stamgegevens.
- Groepsbedrijf, klant en project. Werk voor meerdere bedrijven valt onder een gezamenlijk project met een verdeling erachter. Groepsbedrijf en klant passen in hetzelfde model, met een kenmerk intern of extern. Incidenteel een externe klant toevoegen moet kunnen.
- Soorten werk en projecten: twee niveaus, project en soort of categorie. Per soort leg je vast voor welke afdelingen hij beschikbaar is. Anders wordt de lijst onoverzichtelijk, zoals nu in Exact. Should.
- Omschrijving: het veld moet er zijn. Of het verplicht is, hangt af van hoe specifiek de projecten zijn.
- Vestiging als subniveau: die behoefte was er eerder, maar is nu zwak. Could.
- Verwijzing naar een ticket: must voor Marketing. Marketing wil vanuit een logboek registreren, zodat een groot deel van de dag al is ingevuld. Voor andere afdelingen is het optioneel.
- Afdeling en contracturen komen uit de medewerkergegevens. Bron bij voorkeur Nmbrs, en Microsoft 365 voor agenda-informatie.
- Declarabel, facturabel en intern zijn een eigenschap van het project, geen keuze per urenregel. Interne projecten zijn iets anders dan ziekte of verlof.

## Normuren, tarieven en abonnementen

- Bij Marketing kan het aantal gefactureerde uren afwijken van de bestede uren. Normuren per taak zijn een mogelijkheid. Voor Marketing zijn declarabel en facturabel verschillende begrippen. Het verschil ontstaat bij een te lage begroting of een vaste prijs, en dat verschil moet meetbaar zijn.
- Tarief: een standaardtarief per medewerker met een afwijking per klant, of een tarief per ring. Iemand moet dat beheren. Of een bedrijf btw-plichtig is, hoort bij de klant.
- Abonnementen en terugkerend werk: per project leg je vast of je op uren of per abonnement factureert, eventueel met een frequentie.

## Rooster, afwezigheid en codes

- Contracturen per week vastleggen en de volledigheid per week controleren, niet per dag. Het rooster dient als visuele hulp, en weekenden blijven beschikbaar. Een periodieke controle kondig je vooraf duidelijk aan.
- Een gedeelde codelijst voor algemene categorieën, plus een eigen lijst per afdeling. Feestdagen worden automatisch ingevuld.
- Verlof en ziekte staan al in Nmbrs en VerzuimSignaal. Voor een volledig weekoverzicht zijn ze toch nuttig. Ik bracht in dat gezondheidsgegevens bijzondere persoonsgegevens zijn. Dus hooguit een algemene categorie afwezigheid, geen medische details. {{naam:6}} was het daarmee eens.
- Codes blijven stabiel, zodat je jaren kunt vergelijken. Alleen managers of beheerders maken codes aan, om wildgroei te voorkomen.
- Minimale tijdseenheid: nu een kwartier. Helemaal vrijlaten wordt chaotisch. Mogelijk wordt het instelbaar.

## Afspraken en vervolg

- Ik maak eerst een prototype voor de invullers, daarna een tweede voor de achterkant. Op beide verzamel ik feedback, pas daarna begint de echte ontwikkeling. Het prototype wordt interactief en ik maak het met hulp van AI. Het is nog geen werkende Power Automate-oplossing.
- {{naam:6}}: "Goed bezig. Je hebt hier duidelijk veel aandacht aan besteed." {{naam:10}} is benieuwd naar het prototype.

## Nog open

- Het besluit van de directie over hoe strikt de volledigheid wordt gecontroleerd.
- Hoe strak urenregistratie en facturatie aan elkaar worden gekoppeld.
- De juridische uitwerking van correcties na afsluiting.
- De inrichting van tarieven en vaste afspraken bij Marketing.
