---
title: Methoden, werkwijzen en processen
slug: /software-ontwikkeling/methoden
section: 5
order: 1
---
# Methoden, werkwijzen en processen

## Deel 1 - Vragenlijst

### Doel & context

1. Wat ontwikkelt of onderhoudt het bedrijf?

Florys is een recruitingbedrijf. Proces & IT ontwikkelt en onderhoudt vooral interne systemen: monitoring-tooling, het ATS en dashboards voor marketing. Het ATS is nu nog een koppeling; ze gaan het zelf bouwen.

2. Voor wie wordt dit ontwikkeld?

Voor intern gebruik. De belangrijkste gebruikers zijn recruiters en marketing. Proces & IT gebruikt de systemen ook zelf.

3. Welke producten, diensten of software zijn belangrijk?

Het ATS (applicant tracking system): daarmee houden recruiters sollicitanten en vacatures bij. Topdesk: daarmee lopen tickets en issues. Daarnaast de monitoring-tooling en de dashboards voor marketing.

4. Wat zijn belangrijke doelen van het bedrijf?

De kern is het contact met de sollicitant en met bedrijven die een vacature bieden. Uit het gesprek met de vestigingsmanager: recruitment is een match tussen kandidaat en opdrachtgever, niet alleen een cv tegen een vacature. Goed werk is als de kandidaat blij is en het bedrijf blij is met de nieuwe medewerker. Uit de beroepsoriëntatie: de directeur schetste richting 2030 dat personeel goed verdient en mensen goed aan werk geholpen worden. Winst staat niet op de eerste plek; de oorsprong van het bedrijf wel.

Proces & IT draagt daaraan bij door het dagelijks werk van recruiters en marketing te ondersteunen.

5. Welke rol speelt softwareontwikkeling hierin?

Ondersteunend. Software is niet het product dat Florys verkoopt. De kern blijft het contact met de sollicitant of met de bedrijven die vacatures bieden.

### Proces

Twee gescheiden stromen. Tickets van recruiters, marketing, business en support worden geen bouwopdracht. Nieuwbouw begint bij een koersvergadering of bij de projectmanager.

1. Hoe komt een idee, probleem of behoefte binnen?

Support: een storing of hulpverzoek komt vaak eerst als telefoontje naar de 1e-lijns IT-support, niet naar R&D en niet meteen als ticket. De 1e lijn vraagt dan om het alsnog in Topdesk te zetten, voor het overzicht. Daarna wordt de prioriteit bepaald: of het een blokker is, hoeveel medewerkers het raakt, en hoe ingrijpend het is. Het ticket gaat vervolgens terug naar de 1e-lijns IT-support om het op te lossen. Voor recruiters is niet altijd duidelijk wanneer iets een ticket moet zijn en wanneer een gesprek volstaat (gesprek {{naam:3}}). Bronnen van die meldingen zijn recruiters, marketing, business en support.

Nieuwbouw komt daar niet uit. Een grote keuze, zoals het eigen ATS, komt uit periodieke vergaderingen over de verdere koers. Een kleiner project, zoals een dashboard, komt van de projectmanager.

Een koersbesluit of een opdracht van de projectmanager wordt een issue op het scrum-bord als het groter is of relevant voor de sprint. Vaak komt er daarbij een Topdesk-ticket, niet als bron van het werk maar om de bestede uren bij te houden.

2. Wie bepaalt of hier iets mee gebeurt?

Tickets: prioriteit hangt af van of het een blokker is, hoeveel medewerkers het raakt, en hoe ingrijpend het is voor het werk. Dat hoorde ik van iemand anders dan {{naam:3}}; die wist het zelf niet. Wie de afweging maakt, staat er niet bij.

Nieuwbouw: kleine projecten beslist de projectmanager. Grote koerskeuzes vallen in die periodieke vergadering. Ik woon die niet vaak bij. De ene keer dat ik erbij was, was de directeur ook betrokken. Wie verder beslist, weet ik niet precies.

3. Hoe wordt dit vertaald naar een requirement, user story of taak?

Geen vastgelegde user story gezien. Groter of sprint-relevant werk wordt een issue op het scrum-bord. Daarnaast vaak een Topdesk-ticket waarop de bestede uren worden bijgehouden. Kleiner werk hoeft niet op het bord. Mijn eigen plan-tool en ADR’s tijdens de bijbaan zijn mijn werkwijze, niet die van het team.

4. Hoe wordt bepaald wat wanneer wordt opgepakt?

De projectmanager zet kleinere projecten uit. Wat groter is of in de sprint hoort, staat als issue op het scrum-bord. Een sprint duurt vaak een week en soms langer. Ik heb niet gezien wie de issues op het bord zet; de keren dat ik keek, stonden ze er al. De stand komt in een vergadering die de projectmanager leidt. Vaste stand-ups zijn er weinig (soms 1–2× per week, geen vast format). Bij de factuur-automatisering stemde ik “deze week af” af met {{naam:4}}: eerst security, dan deployment.

5. Hoe wordt het ontwikkeld?

Een mix van N8N-flows (bijvoorbeeld WhatsApp met LLM’s), Power Automate (er is een voorstel om dat uit te faseren), Python, en veel genereren met Claude. Code staat op GitHub. In de ontwikkelfase wordt naar de main branch gepusht. Met GitHub werken is recent de conventie geworden. Bij {{naam:1}} zag ik een lus: prompt met het bedoelde gedrag, error naar Claude, oplossing, opnieuw, tot het werkt of de dag stopt. Zijn lat: de code begrijpen, de output moet kloppen, security moet gewaarborgd zijn; daarna mag je “vibe-coden”.

6. Hoe wordt de code gecontroleerd en getest?

Een formeel pull-requestsysteem heb ik niet gevonden. Op een grote website kan dat wel bestaan; in de ontwikkelfase die ik zie is het pushen naar main. Tijdens het bouwen kijk ik handmatig of het werkt zoals bedoeld. Vóór een release draaien unit tests. De lat die {{naam:1}} noemde is begrijpen, output controleren en security. Bij de factuur-automatisering in week 5 was veel nog niet getest.

7. Hoe wordt een release/deployment uitgevoerd?

Het ene project dat ik van begin af meemaakte volgde OTAP niet strikt. Er was een ontwikkelfase, en die diende meteen als testen, inclusief handmatig kijken of het werkt. Vóór de release draaien unit tests. Een aparte productieomgeving was er niet, omdat het een interne tool was. Eerder zag ik bij het bedrijf wel OTAP, vooral O, T en P, en Acceptatie niet; dat gold niet voor dit project. De deploy van de factuur-automatisering liep praktisch via {{naam:12}} en stond in week 5 nog niet op een Azure web service.

8. Wat gebeurt er na de release?

Bij die interne tool is “live” geen aparte productiestap. Wie hem gebruikt hangt af van de doelgroep. Een monitoringdashboard is bijvoorbeeld voor iedereen te zien in de IT-ruimte. Af is hier: de doelgroep kan hem gebruiken. Een formele acceptatie heb ik niet gezien.

9. Wat gebeurt er als er een bug of probleem wordt gevonden?

Meldingen van gebruikers lopen via een telefoontje naar de 1e-lijns IT-support en daarna Topdesk. Na de prioriteit lost de 1e lijn het op. Breekt een interne tool, dan wordt dat ook een ticket. Vaak pakt de bouwer in R&D dat ticket op, niet de 1e lijn. De bouw begint dus niet bij een ticket; een defect erna komt wel in Topdesk terecht.

### Rollen & verantwoordelijkheden

1. Wie doet wat?

Recruiters, marketing, business en support gebruiken de systemen en melden problemen. 1e-lijns IT-support neemt die telefoontjes aan, laat ze in Topdesk zetten, en lost het ticket op nadat de prioriteit vaststaat. Daarnaast installeert de 1e lijn laptops, deelt apparaten uit en koopt hardware in. R&D (o.a. {{naam:1}}, mijn primaire schakel) doet feature- en flow-werk, niet de eerstelijns meldingen. De projectmanager leidt de statusvergadering. {{naam:12}} deed de deploy bij de factuur-automatisering. Informeel is er een Azure-rol en een AI-bouwer; AI-bouw zit niet alleen in R&D, ook mensen uit marketing bouwen mee.

2. Welke rollen zijn betrokken bij het ontwikkelproces?

De projectmanager zet kleinere projecten uit. Grote koerskeuzes zitten in een periodieke vergadering; de directeur was betrokken de keer dat ik meekeek. R&D bouwt. {{naam:12}} deed de deploy bij de factuur-automatisering. Recruiters, marketing, business en support melden storingen, maar leveren geen bouwopdracht. Een aparte tester of acceptant heb ik niet gezien; testen zit in de ontwikkelfase.

3. Wie neemt welke beslissingen?

Kleine projecten: de projectmanager. Grote koers, zoals het eigen ATS: de periodieke vergadering, met de directeur er in elk geval één keer bij. Verdere stemmen in die vergadering ken ik niet. Ticketprioriteit is een andere beslissing: blokker, aantal mensen, ingrijpendheid. Inhoudelijk werd het eigen ATS haalbaar geacht door huidige AI-technieken, om los te komen van een derde partij.

4. Wie is verantwoordelijk voor kwaliteit?

Geen aparte kwaliteitsrol gezien. De lat die {{naam:1}} noemde ligt bij degene die bouwt: code begrijpen, output klopt, security gewaarborgd.

5. Waar vinden overdrachtsmomenten plaats?

Support: van beller naar 1e-lijns IT-support, dan een Topdesk-ticket, dan prioriteit, dan terug naar de 1e lijn om het op te lossen. Nieuwbouw: van koersvergadering of projectmanager naar een scrum-issue, als het groot of sprint-relevant is, plus vaak een Topdesk-ticket voor de uren. Bij de factuur-automatisering daarna naar {{naam:12}} voor de deploy. Daarna naar de doelgroep, bijvoorbeeld het scherm in de IT-ruimte. Breekt een interne tool, dan via een ticket naar de bouwer in R&D, niet standaard naar de 1e lijn.

6. Waar ligt de verantwoordelijkheid als iets misgaat?

Het ticket wordt een Topdesk-melding. Na de prioriteit lost de 1e-lijns IT-support een gewone melding op. Breekt zelfgebouwde software, dan pakt vaak de bouwer in R&D het ticket op. Topdesk houdt intussen het overzicht, ook op de uren van bouw-werk.

### Methoden & werkwijzen

1. Welke ontwikkelmethode/werkwijze wordt gebruikt?

Geen leerboek-Scrum, wel sprints. Groter of sprint-relevant werk staat als issue op het scrum-bord. Er is een statusvergadering, en weinig vaste stand-ups. Bouwen is AI-gedreven, op GitHub, met push naar main. Uren van dat werk staan vaak op een Topdesk-ticket. Storingen van gebruikers zijn een andere stroom, tot een interne tool breekt: dan wordt het alsnog een ticket dat de bouwer vaak oppakt.

2. Waarom is voor deze werkwijze gekozen?

Niet vastgelegd. De cultuur is informeel, met weinig merkbare hiërarchie en relatief veel solo-werk.

3. Welke meetings/momenten zijn onderdeel van het proces?

Periodieke vergadering over de verdere koers (grote bouwkeuzes). Sprint, vaak een week en soms langer. Statusvergadering, geleid door de projectmanager. Soms 1–2 check-ins per week, zonder vast format. Geen vaste daily. Wie de sprint opent en de issues op het bord zet, heb ik niet gezien.

4. Welke afspraken gelden binnen het team?

Meldingen horen in Topdesk, ook als iemand eerst belt. Bestede uren van bouw-werk horen vaak ook op een Topdesk-ticket. De lat van {{naam:1}}: code begrijpen, output klopt, security gewaarborgd. Tijdens het bouwen handmatig kijken of het werkt. Vóór een release draaien unit tests.

5. Hoe wordt code gereviewd?

Geen formeel pull-requestsysteem gevonden in de ontwikkelfase. De check die ik hoorde doet de bouwer zelf. Op een grote website kan een pull request wel bestaan; dat heb ik niet gezien.

6. Hoe wordt gewerkt met branches en pull requests?

In de ontwikkelfase wordt alles naar de main branch op GitHub gepusht. GitHub als conventie is recent. Pull requests heb ik daar niet gevonden.

7. Hoe worden testen uitgevoerd?

Tijdens development handmatig kijken of het werkt zoals bedoeld. Vóór een release draaien unit tests. Bij het project dat ik van begin af meemaakte was er geen aparte testomgeving; de ontwikkelfase was de test. Bij de factuur-automatisering in week 5 was veel nog niet getest. Een plek waar de testresultaten worden bewaard, heb ik niet gezien.

8. Hoe wordt CI/CD gebruikt?

Geen pipeline gezien. Vóór een release worden unit tests uitgevoerd. Deploy komt voor (via {{naam:12}}). Voor die interne tool was er geen aparte productieomgeving.

9. Welke onderdelen van de werkwijze werken goed en welke minder goed?

Korte lijnen: vestiging en IT zitten dicht bij elkaar, bellen werkt snel ({{naam:3}} is tevreden over de samenwerking). AI maakt bouw mogelijk die eerder niet de moeite was (eigen ATS).

Minder strak: recruiters en IT hebben een ander ritme (bellen versus ticket), daardoor mist Topdesk soms de melding. Weinig ceremonies en veel solo-werk. Pushen naar main zonder pull request, en bij interne tools geen aparte productieomgeving. Unit tests horen vóór de release, maar bij de factuur-automatisering in week 5 was veel nog niet getest.

### Artefacts & tooling

1. Welke tools worden gebruikt?

Topdesk, scrum-bord, GitHub, ATS (nu een koppeling met een derde partij), N8N, Power Automate, Python, Claude / Claude Code, Azure (web service genoemd; factuur-automatisering stond daar in week 5 nog niet op). OTAP heb ik bij het bedrijf gezien, niet bij het interne project dat ik van begin af volgde. Monitoring-tooling en marketingdashboards zijn producten, geen ontwikkeltools.

2. Waarvoor wordt iedere tool gebruikt?

Topdesk: tickets van gebruikers, én vaak de bestede uren van bouw-werk. Scrum-bord: issues voor groter of sprint-relevant werk. ATS: sollicitanten en vacatures. N8N: automatiseringsflows. Power Automate: nog veel flows, met het idee om het uit te faseren. Claude: genereren en fouten oplossen. GitHub: code, in de ontwikkelfase op main; recent de conventie. Azure: hosting, in elk geval beoogd voor web services. OTAP: gezien in het bedrijf, niet gevolgd door de interne tool die ik van begin af meemaakte.

3. Waar worden requirements/user stories bijgehouden?

Als issue op het scrum-bord, wanneer het groter is of in de sprint hoort. Geen aparte user-storylijst gezien. De uren staan vaak op het bijbehorende Topdesk-ticket.

4. Waar staat de backlog?

Op het scrum-bord, voor werk dat sprint-relevant is. Kleiner werk hoeft daar niet op. Een aparte backlog naast het bord heb ik niet gezien.

5. Waar wordt code opgeslagen?

Op GitHub. In de ontwikkelfase op de main branch.

6. Waar worden testcases/resultaten bijgehouden?

Geen aparte testcase-lijst gezien. Tijdens het bouwen is de check handmatig. Unit tests draaien vóór de release; een archief van de resultaten heb ik niet gezien.

7. Waar staat documentatie?

Geen teamplek gezien. ADR’s gebruik ik zelf; dat is niet de teamafspraak.

8. Hoe worden releases bijgehouden?

Niet vastgelegd.

9. Welke dashboards/rapportages worden gebruikt?

Marketing heeft dashboards (product voor die afdeling). Monitoring-tooling bestaat. Een dashboard voor de voortgang van ontwikkeling heb ik niet gezien. Voortgang lijkt via het scrum-bord en de statusvergadering te lopen.

### Besturing & verbetering

1. Hoe wordt de kwaliteit bewaakt?

Door de bouwer, langs begrijpen / output / security, plus een handmatige check tijdens het bouwen en unit tests vóór de release. Voor meldingen en defecten na ingebruikname: Topdesk.

2. Hoe wordt voortgang gemeten?

Statusvergadering en het scrum-bord. Bestede uren vaak op een Topdesk-ticket. Geen burndown gezien.

3. Welke kwaliteitscriteria worden gebruikt?

Voor tickets: blokker, aantal getroffen medewerkers, ingrijpendheid. Voor code: de lat van {{naam:1}}. Geen geschreven definition of done gezien.

4. Hoe worden problemen besproken en geëscaleerd?

Gebruikers bellen de 1e-lijns IT-support, daarna komt het in Topdesk. Prioriteit op impact, en dan lost de 1e lijn het op. Breekt een interne tool, dan wordt het een ticket en pakt de bouwer in R&D het vaak op. Een pad voorbij die bouwer heb ik niet gezien.

5. Hoe wordt feedback van klanten, gebruikers of teamleden verzameld?

Geen vast kanaal gezien, behalve het contact met recruiters (bellen / Topdesk) en de statusvergadering.

6. Hoe wordt bepaald wat beter kan?

Grote koers in de periodieke vergadering. Kleinere projecten via de projectmanager. GitHub is recent de conventie geworden.

7. Welke verbeteringen zijn de afgelopen periode doorgevoerd?

Koers richting een eigen ATS, om los te komen van de derde partij; haalbaar geacht door huidige AI-technieken. Voorstel om Power Automate meer uit te faseren; of dat al is uitgevoerd, weet ik niet. Overstap naar GitHub als plek voor code.

8. Wie bepaalt welke verbeteringen worden uitgevoerd?

Grote verbeteringen in de koersvergadering (directeur was erbij toen ik meekeek). Kleinere projecten de projectmanager.

---

## Deel 2 - BPMN

Dit is de SDLC van Proces & IT, plus de rand waar gebruikers die cyclus raken. Recruiters, marketing en business support staan erin als melders en als doelgroep. Hun eigen werk, zoals kandidaten matchen, hoort hier niet in.

De supportstroom en de bouwstroom beginnen los van elkaar. Ze raken elkaar weer als een interne tool breekt: dan wordt het een ticket, en pakt de bouwer het vaak op.

![Stroomschema van de SDLC van Proces & IT: de supportstroom loopt van storing of hulpverzoek via bellen naar 1e-lijns IT-support en een Topdesk-ticket met prioriteit naar oplossen door de eerste lijn. De bouwstroom loopt van koersvergadering of projectmanager via een scrum-issue naar bouwen op GitHub, handmatig kijken en unit tests, en dan in gebruik. Breekt het, dan volgt een Topdesk-ticket dat vaak de bouwer in R&D oppakt.](../bestanden/bpmn-sdlc-proces-it.svg)

<details><summary>Broncode (Mermaid)</summary>

```mermaid
flowchart TB
  subgraph supportstroom [Support]
    subgraph melders [Recruiters, marketing, business en support]
      signaal[Storing of hulpverzoek]
    end
    subgraph lijn [1e-lijns IT-support]
      bellen[Bellen naar 1e-lijns IT-support]
      ticket[Ticket in Topdesk]
      oplossen[1e lijn lost het op]
      signaal --> bellen --> ticket
    end
    subgraph prioLane [Prioriteit]
      prio["Prioriteit: blokker, hoeveel mensen, hoe ingrijpend"]
      ticket --> prio --> oplossen
    end
  end
  subgraph bouwstroom [Nieuwbouw, R&D]
    subgraph koers [Periodieke koersvergadering]
      groot["Grote keuze, bv. eigen ATS. Directeur was erbij toen ik meekeek"]
    end
    subgraph pm [Projectmanager]
      klein["Kleiner project, bv. dashboard"]
    end
    subgraph rnd [R&D]
      issue["Scrum-issue als het groter is of in de sprint hoort"]
      uren["Topdesk-ticket voor bestede uren"]
      bouwen["Bouwen op GitHub, push naar main"]
      hand["Handmatig kijken of het werkt"]
      unit["Unit tests vóór de release"]
      groot --> issue
      klein --> issue
      issue --- uren
      issue --> bouwen
      bouwen --> hand
      bouwen --> unit
    end
    subgraph gebruik [Doelgroep]
      live["In gebruik. Bv. monitoringdashboard in de IT-ruimte"]
      bug["Breekt: ticket in Topdesk"]
      oppak["Vaak pakt de bouwer in R&D dat op"]
      hand --> live
      unit --> live
      live --> bug --> oppak
    end
  end
```

</details>



Kleiner werk hoeft niet op het scrum-bord. Een sprint duurt vaak een week, soms langer. Wie de issues op het bord zet, heb ik niet gezien; ze stonden er al. De statusvergadering zit naast de bouwstroom. Deploy van de factuur-automatisering liep via {{naam:12}}, de adviseur werkplek en security. Een aparte productieomgeving had die interne tool niet.

---

## Deel 3 - Theorie-praktijkmatrix

Kader: Scrum (bord, issue, review, aparte test) en een lineaire SDLC (ontwikkeling, test, acceptatie, productie, met bronbeheer via branches). De supportstroom telt niet als SDLC.


| Vraag                                                                    | Antwoord                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wat komt overeen met de theorie?                                         | Sprints duren vaak een week, soms langer, en groter werk staat op een bord. De stand wordt besproken. Code staat in Git. Tijdens het bouwen wordt handmatig gekeken of het werkt, en vóór de release draaien unit tests. Na ingebruikname komt een defect terug als ticket.                                                  |
| Wat wijkt af?                                                            | Weinig ceremonies naast het bord. Ik zie de sprint niet starten; de issues staan er al. Geen pull request: alles gaat naar main. De ontwikkelfase is meteen de test; een interne tool heeft geen aparte productie. Uren staan op een Topdesk-ticket, niet alleen op het bord. De bouwer pakt het defect daarna vaak zelf op. |
| Wat ontbreekt?                                                           | Een review door iemand anders. Een aparte productieomgeving voor die interne tool. Acceptatie heb ik daar niet gezien. Wie een issue op het bord zet, heb ik niet gezien.                                                                                                                                                    |
| Waarom zijn er verschillen?                                              | Het is een interne tool voor een beperkte doelgroep, geen product naar buiten. De cultuur is informeel. GitHub als conventie is recent. Uren bijhouden in Topdesk sluit aan op hoe IT meldingen al registreert. Een sprint van een week past bij klein intern werk; langer kan als het niet af is.                           |
| Wat werkt beter in de praktijk?                                          | Kleine projecten kunnen bij de projectmanager starten zonder een zware poort. Groot werk komt wel op het bord als het in de sprint hoort. Unit tests vóór de release vangen een deel op zonder een aparte testomgeving. De bouwer die het ticket van een breuk oppakt, kent de tool al.                                      |
| Wat zijn de gevolgen (kwaliteit, snelheid, samenwerking, flexibiliteit)? | Snelheid is hoog. Kwaliteit leunt op de bouwer, een handmatige check en unit tests vóór release, zonder reviewpoort op main. Planning van sprint-werk is zichtbaar op het bord; kleiner werk minder. Samenwerking met gebruikers over een breuk loopt via Topdesk terug naar dezelfde bouwer.                                |
| Wat zou je verbeteren, en waarom?                                        | Twee punten, uitgewerkt onder [Verbeterpunten](#verbeterpunten): conventies vastleggen op een plek die mensen én AI lezen, en toegang tot code alleen via persoonlijke accounts.                                                                                                                                            |


---

## Verbeterpunten

Twee punten uit eigen observatie. Ik wilde ze voorleggen aan {{naam:4}} in het gesprek halverwege, op 3 december. Dat gesprek ging niet door, omdat ik in week 14 afwezig was wegens ziekte ([gesprek 7](../gesprekken/gesprekken.md#gesprek-7-halverwege-gepland-niet-gevoerd)). Het eerste punt heb ik dus nog niet met Florys besproken, en het tweede punt kaart ik daar voor het eerst aan.

### 1. Conventies op een vaste plek

Ik vroeg {{naam:12}} of er codeconventies zijn. Die zijn er niet. Er zijn wel afspraken: de lat van {{naam:1}} (code begrijpen, output klopt, security geregeld) en GitHub als plek voor code. Die staan alleen nergens op papier.

Dat het hierdoor misging, heb ik niet gezien. Toch verwacht ik problemen. De code wordt grotendeels met Claude gebouwd, door verschillende mensen. Zonder vastgelegde afspraken kiest elke bouwer, en elke AI-sessie, een eigen stijl. De kwaliteit gaat dan wisselen en code van een ander is lastiger te lezen. Nu pakt de bouwer een breuk vaak zelf op (zie de BPMN). Is die er niet, dan moet een ander zich eerst inlezen.

Voorstel: leg de conventies vast op één plek die mensen en AI allebei lezen. Dat kan een `CLAUDE.md` in elke repository zijn, of een gedeelde skill. Begin klein: mappenstructuur, naamgeving en de lat van {{naam:1}}.

Raakt aan: kwaliteit en samenwerking.

### 2. Toegang tot code per persoon

In GitHub krijgt iedereen rechten via een eigen account en teams. Ik heb bewust geen lees- en schrijfrechten op alle code. Dat vind ik terecht, want daar heb ik niets te zoeken. Toch loopt niet alle toegang tot code via persoonlijke accounts.

Gedeelde toegang omzeilt de rechten per persoon. Wat ermee gebeurt, is niet terug te leiden naar één persoon. En wie vertrekt, houdt toegang zolang niemand het wachtwoord verandert. Offboarding is dan niet betrouwbaar.

Voorstel: alleen persoonlijke accounts, met toegang via teams. Heeft een geautomatiseerde taak toegang nodig, gebruik dan een machine-account of een GitHub App. Die krijgt een vaste eigenaar en niet meer rechten dan nodig.

Raakt aan: kwaliteit (security) en samenwerking.

---

## AI en ethiek

### Wat ik zag

Claude / Claude Code wordt intensief gebruikt om software te genereren en fouten op te lossen. Bij N8N zag ik een lus van prompt en error. {{naam:1}} zet de lat bij de bouwer: code begrijpen, output klopt, security gewaarborgd; de rest noemde hij vibe-coden. Het eigen ATS wordt nu haalbaar geacht door deze technieken; een jaar geleden niet, omdat ze los willen van een derde partij. In een gesprek met {{naam:1}} kwam ook baanzekerheid langs: dagelijks werk voelt voor hem deels vervangbaar (“gewoon maar wat met Claude praten”). Dat laat zien dat AI naast een kans ook als bedrijging kan worden gezien.

### Reflectie

Ik vind het verstandig om AI te gebruiken om het werk aanzienlijk te versnellen. Het is iets wat projecten sneller, of überhaupt, het levenslicht kan laten zien.

Qua kwaliteit denk ik dat het afhankelijk is van waarvoor de software gebruikt wordt. Een kleine interne tool, om bijvoorbeeld taken te organiseren voor jezelf, mag een mess zijn. Maar iets dat voor jaren gebruikt zal worden, en misschien door meerdere BV's en gebruikers, is de softwarekwaliteit meer van belang. Want als de architectuur niet eens duidelijk is, hoe ga je het dan oplossen als iets breekt?

Qua samenwerking denk ik dat die door AI-coderen vele malen belangrijker is, en het kan niet meer als vroeger met één check-in per dag. Ik denk er zo over: één coder versnelt met AI en produceert meer code dan een dev-team vroeger deed, en toch was de projectmanager vaak in overleg met andere projectmanagers. Als je nu twee dagen elkaar niet spreekt, dan betekent dat dat elk honderd beslissingen heeft genomen waar de ander niets vanaf weet. Dat kan leiden tot structurele divergentie.

Relevante bron: [https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6515379](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6515379)