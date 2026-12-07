---
title: "Samenvatting definitiesessie met {{naam:10}}"
slug: /bijlagen/onderzoek/vertegenwoordiger-business-control-definitiesessie-samenvatting
section: bijlagen
folder: Onderzoek urenregistratie
order: 10
---
# Samenvatting definitiesessie met {{naam:10}}

- Gesprekspartner: {{naam:10}} (businesscontroller, Business Control)
- Wanneer: week 9 (28 oktober)
- Vorm: gesprek met schermdelen, opgenomen en getranscribeerd; een kort stuk aan het begin ontbreekt
- Fase in het onderzoek: fase 3, definities
- Teruggelegd bij de gesprekspartner: nee
- Leidraad: [leidraad voor de definitiesessie](vertegenwoordiger-business-control-definitiesessie-leidraad.md)
- Bron: onderzoeksrepo urenregistratieoplossing, de gespreksverslagen, onder de echte naam van de gesprekspartner (transcript niet overgenomen)
- Deze samenvatting schreef ik achteraf, in week 9, bij het overnemen in dit portfolio. De andere samenvattingen in deze map schreef ik binnen een dag na het gesprek

## Declarabel en facturabel

- Facturabel zijn de uren waarvoor een factuur uitgaat. Declarabel is werk voor een klant dat op een factuur kan komen, maar daar niet altijd op komt. {{naam:10}} vindt zelf dat de twee hetzelfde zouden moeten zijn. Bij {{naam:8}} betekent declarabel eerder: productieve uren.
- Met die definitie zijn externe uren vrijwel altijd declarabel. Dat zijn uren voor een groepsbedrijf of een externe klant op een project.

## Directe uren, kostenverdeling en verdeelsleutel

- Directe uren maakt HR voor één klant, en die uren kunnen gefactureerd worden. Werk voor meerdere bedrijven loopt via een project met een verdeelsleutel. Die stel je per projectcode in.
- Volgend jaar spreekt de organisatie met een aantal bedrijven een kostenverdeling af. Een deel van de kosten wordt dan vooraf verdeeld, een deel per uur gefactureerd. HR blijft uren registreren om te toetsen of de verdeling ongeveer klopt.
- Voor het uren schrijven verandert dat weinig. Medewerkers schrijven op een bedrijf (directe uren) of op een project met een verdeelsleutel. Wat daarna gefactureerd wordt, is een ander verhaal.
- De verdeelsleutels en de facturatie hoeven dus niet in mijn systeem. Ik stelde voor facturatie voorlopig buiten de scope te houden, want facturen gaan via Exact. {{naam:10}} vond dat ook handig.

## Ringen, tarieven en btw

- Vanaf volgend jaar hangt het tarief af van de groep (ring) waarin de klant valt. {{naam:10}} wil liefst één projectcode waarbij de klant het tarief bepaalt, geen aparte projecten per ring.
- Ik zou het tarief aan de klant koppelen, omdat de koppeling aan de ring kan veranderen. Die keuze in de datastructuur bespreek ik nog met {{naam:1}}.
- Btw hangt bijna altijd af van het verzendende en het ontvangende bedrijf: vallen ze in dezelfde fiscale eenheid? Dat ligt dus vast op klantniveau.

## Maandfacturen, correcties en koppeling

- Facturen gaan per maand. Uren die later binnenkomen voor een eerdere maand, gaan op de factuur van de nieuwe periode.
- Crediteren komt voor. Dan wordt de vorige factuur volledig gecrediteerd en komt er een nieuwe, of de volgende factuur krijgt een correctieregel.
- Bij een eerdere werkgever draaide alles strikt om uren: niets factureren zonder dat de uren klopten. Dat vraagt een strakke inrichting van medewerkers, projecten, klanten en prijzen. Zonder verband tussen uren en factuur zeggen de uren weinig, vindt hij. Hij vroeg me na te denken over wat mij het handigst lijkt, na alles wat ik tot nu toe hoorde. {{naam:4}} weet hier ook van, dus dit bespreek ik ook met hem.
- Ik stelde voor wijzigingen vast te leggen als iemand uren aanpast voordat ze naar Exact gaan. Dan staat er wie het deed en wat er eerst stond. Een uur krijgt dan twee statussen: concept, en definitief zodra de factuur er is.

## BV's, bedrijfsonderdelen en labels

- BV's zijn de officiële bedrijven. Een bedrijfsonderdeel of label, zoals recruitment, groepeert meerdere BV's. Voor rapportages is dat groeperen handig; verder staan de meeste bedrijven op zichzelf.
- Kostenverdeling en abonnement komen in de praktijk op hetzelfde neer: een vast bedrag per maand, vooraf bepaald.

## Genormeerde uren en projecttypes

- {{naam:8}} wil een vaste duur per klus. Daar past het model van projecttypes bij. Een project is dan uren maal tarief, of een vast bedrag waarop medewerkers gewoon hun uren schrijven. In een analyse zie je dan of een project productief was.
- Of uren declarabel zijn, hoort bij de projectcode. De medewerker kiest dat niet per regel. Is het echt iets anders, dan liever een andere code.

## Contracturen en meer- of minderwerk

- De volledigheid wordt per week gecontroleerd. Meer uren dan het contract moet kunnen; dat blijkt dan uit de registratie. Bij minder uren is een tijdscode nodig, zoals compensatie of tijd voor tijd. Dat is geen officieel verlof dat in Nmbrs komt. Hoe ik daarmee omga, moet ik nog bedenken.

## Nog open

- De scope rond facturatie afstemmen met {{naam:4}}.
- De datastructuur voor tarief en ring bespreken met {{naam:1}}.
- Hoe ik omga met meer- en minderwerk.
