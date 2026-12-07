---
title: AI-aanpak (doel D)
slug: /bewijs/ai-aanpak
section: 3
order: 32
---
# AI-aanpak (doel D)

## Versie 1 (week 8)

Ingevuld: do 29 okt (week 9), gepland voor week 8. Achteraf ingevuld: ja

Bronnen: [weeklus week 5](weeklussen/week-05.md), [week 7](weeklussen/week-07.md), [week 8](weeklussen/week-08.md), [participant-notitie](../bijlagen/observaties/participant.md), [iteratie-01](../bijlagen/observaties/iteratie-01.md), [iteratie-02](../bijlagen/observaties/iteratie-02.md).

### Mijn aanpak in het kort

Hoe ik controleer, hangt af van het doel. Een wegwerpprototype krijgt bijna geen controle, een bron in mijn onderzoek wel. Ik laat AI het werk doen, maar de aanpak kies ik zelf. Een plan lees ik door voordat het wordt uitgevoerd.

### Werkwijze

1. **Aanpak kiezen.** Ik denk eerst na over verschillende manieren om iets aan te pakken, of ik vraag AI om opties. Daaruit kies ik er één.
2. **Plan laten maken.** De agent werkt die aanpak uit in een plan. Ik lees het door en vraag om wijzigingen als dat nodig is.
3. **Uitvoeren.** De agent voert het plan uit. Is iets in de aanpak niet duidelijk of loopt hij vast, dan stelt hij mij een vraag. Dan zoek ik het uit, of ik zeg direct wat hij moet doen.
4. **Controleren naar doel** (zie de tabel hieronder).

### Waarvoor ik AI inzet

| Soort werk | Hoe | Controle | Voorbeeld |
| --- | --- | --- | --- |
| Bouwen: wegwerpprototype | Eerst de scope vastleggen, dan stap voor stap laten bouwen | Bijna niets. Hooguit of de invullers hun taken kunnen doen | Prototype 1 urenregistratie in één dag (week 8): localStorage, HTML/CSS/JS-SPA, alleen invullers, eisen uit de literatuurstudie |
| Bouwen: software die blijft | Vrijwel volledig met Claude, bijgestuurd op architectuur | In week 5 weinig getest. Bijgestuurd op mappenstructuur en bestandsgrootte | Factuur-automatisering (week 5) |
| Literatuurstudie | AI zoekt bronnen, ordent ze in een YAML-bestand en schrijft een concept-synthese | Ik lees de synthese, check bronnen steekproefsgewijs en herschrijf de synthese in mijn eigen stijl. Bij elke bron wil ik begrijpen waar die over gaat: past hij direct of alleen zijdelings? Zo vergroot ik geen claims uit tegenover stakeholders en laat ik niets liggen | Literatuurstudie voor het onderzoek urenregistratie (LU2) |
| Plannen | Losse planningen laten samenvoegen | Doorlezen en naast de besluitmomenten leggen | Schoolplanning en de planning van {{naam:4}} samengevoegd tot één plan (week 7) |
| Tekst en documenten | Laten schrijven of omzetten | Altijd doorlezen, zelf aanpassen of om aanpassingen vragen | Onderzoeksplan van Word naar markdown met Copilot |

### Wat ik bij anderen zag

- {{naam:1}} legt de lat bij de bouwer: je begrijpt de code, de output klopt en de security is geborgd. Daarbuiten mag je "vibe-coden" ([iteratie-02](../bijlagen/observaties/iteratie-02.md)).
- Bij een N8N-flow zag ik een lus: error naar Claude, oplossing, nieuwe error, weer doorsturen ([iteratie-01](../bijlagen/observaties/iteratie-01.md)).

### Wat veranderde sinds week 5

In week 5 liet ik bijna alles door Claude doen en testte ik weinig. In week 8 legde ik eerst de scope vast. Daarna bouwde ik in stappen, met een designsysteem als basis en een agent die de parallelle repo bekeek. De controle is niet strenger geworden, wel bewuster gekozen. Bij een wegwerpprototype controleer ik weinig, bij onderzoek en tekst veel.

### Waar ik tegenaan loop

In week 8 accepteerde ik dingen die niet klopten, omdat ik het prototype in één dag af wilde hebben. Dat kan een goede keuze zijn, maar ik heb nergens vastgelegd waarom ik het accepteerde. Daardoor kan ik achteraf niet uitleggen dat ik bewust minder controleerde om tijd te winnen.

Een tweede punt speelt al langer dan deze stage. Ik laat AI vaak te snel dingen veranderen, zonder dat ik de code zelf volledig begrijp. Dan raak ik de draad kwijt. Het duidelijkste voorbeeld is een schoolproject in periode 4 van jaar 2. We werkten in een fork van openmrs-module-htmlformentry. De opdracht: met OTAP werken, tests toevoegen, refactoren en observability toevoegen op kritieke punten. Daarmee moesten we aantonen dat we de codebase betekenisvol hadden verbeterd. Omdat ik zelf weinig echt met de code bezig was, controleerde ik ook de opdracht minder. Dat liet ik aan de AI over. Daardoor kon ik niet alle code uitleggen en miste ik wat de bedoeling precies was.

In de stage zie ik het te snel accepteren terug in week 5 (weinig getest) en week 8 (nauwelijks gecorrigeerd). Of ik daar ook de draad kwijtraakte, heb ik toen niet vastgelegd. Vanaf week 9 houd ik dat bij in rij D van de weeklus.

### Richting versie 2 (week 12)

- Minder snel accepteren. Accepteer ik toch iets dat niet klopt, dan noteer ik waarom, bijvoorbeeld in de commit of in een ADR. Zo kan ik verantwoorden waar ik tijd boven controle zette.
- Eerst zelf de opdracht lezen. Voordat ik AI laat bouwen, weet ik wat de bedoeling is.
- Wijzigingen kunnen uitleggen. Voordat ik een wijziging accepteer, kan ik in één zin zeggen wat er veranderde en waarom.

## Versie 2 (week 12)

Ingevuld: ma 30 nov (week 14), gepland voor week 12. Achteraf ingevuld: ja. Week 13 heb ik meegenomen.

Bronnen: [weeklus week 9](weeklussen/week-09.md) t/m [week 13](weeklussen/week-13.md), [peillus D](peillussen/doel-d.md) peiling 2, [feedbacklog](../feedback/feedbacklog.md) F-07 t/m F-09, de codebase van Timebook (het prototype urenregistratie).

### Mijn aanpak in het kort

Ik werk spec-driven. De specs zijn de source of truth: daarin staat wat de software moet doen, en pas daarna bouwt de AI. Ik accepteer snel wat een agent maakt. Ik controleer op architectuur en specs, niet regel voor regel in de code.

### Werkwijze

1. **Spec vastleggen.** Uit het gesprek met een stakeholder leg ik een nieuwe spec vast, of ik werk een bestaande bij.
2. **Laten checken.** Claude zoekt waar de nieuwe spec botst met de bestaande specs, waar een gat ontstaat, wat inconsistent is en welk scenario mis kan gaan.
3. **Zelf beslissen.** Over die punten denk ik zelf na, en ik kies.
4. **Laten bouwen.** De agent bouwt wat in de specs staat.
5. **Architectuur bewaken.** Architectuurtests controleren of de structuur klopt. Klopt de architectuur niet, dan laat ik een agent het oplossen.

In week 13 werkte het precies zo, met de wensen van de gebruikers (F-08, F-09) en de aanpak voor Entra. Zonder de specs als source of truth had Claude mijn input gewoon gebouwd en zelf de beslissingen genomen.

### Waarvoor ik AI inzet

| Soort werk | Hoe | Controle | Voorbeeld |
| --- | --- | --- | --- |
| Bouwen: software die blijft | Spec-driven: eerst de specs, dan bouwen. In week 12 zette ik de bestaande codebase om naar specs met OpenSpec | Architectuurtests en de specs. In Timebook bewaken tests met ArchUnitNET de lagen per module (de Domain-laag gebruikt geen EF Core en geen Infrastructure), de grenzen tussen modules, de verwijzingen tussen projecten en conventies zoals styling via tokens en verboden packages. Elke test verwijst naar de ontwerpbeslissing (ADR) waar hij bij hoort | Prototype urenregistratie (Timebook), week 11–13 |
| UI-ontwerp | Niet meer "maak een goede UI". Ik bedenk een paar wensen voor wat de UI moet bereiken. Agents, soms meerdere, werken daar allerlei opties voor uit in een artefact. Ik werk aan meerdere schermen tegelijk en stuur bij: "maak van idee 7 versies, en kijk daarbij naar dit of dat" | Ik beoordeel de opties zelf. De feedbacklus is snel, en daardoor kan ik meer sturen op de UI | Het invoerscherm, in een ochtend herontworpen met Claude Design na de feedback van {{naam:4}} (week 12, F-07) |
| Literatuurstudie | Zoals in versie 1 | Zoals in versie 1 | Literatuurstudie voor het onderzoek urenregistratie (LU2) |
| Plannen | Zoals in versie 1 | Zoals in versie 1 | - |
| Tekst en documenten | Zoals in versie 1 | Zoals in versie 1. Bij schoolwerk accepteer ik nog snel: in week 9 nam ik de lijst van Claude met wat er voor LU1 ontbrak over, zonder die zelf naast de rubric te leggen | Lijst van Claude voor LU1 (week 9) |

### Wat ik bij anderen zag

In het bedrijf zag ik een applicatie waar alle medewerkers van de afdeling Business Support & IT mee werken. Die is in twee maanden gebouwd, volledig vibe-coded. Het werkt, en ik zie ook waarom. Er is één stakeholder, de manager. Geeft een medewerker feedback en is het een goed idee, dan vibe-codet hij het meteen.

Voor mijn applicatie zou dat volgens mij niet werken. Ik heb meerdere stakeholders en de feedbacklus is langzamer, dus het moet vooral gewoon goed zijn. Weten wat goed is, terwijl er zoveel verschillen zijn, los je niet op met meer tokens of meer code. Er moeten keuzes worden gemaakt, en die liggen vast in specs. Het contextwindow van één manager kan alles onthouden. Voor meerdere afdelingen, voor één app, over meerdere jaren, is het niet groot genoeg. Daarvoor zijn specs beter.

### Wat veranderde sinds versie 1

In versie 1 nam ik me drie dingen voor.

- **Noteren waarom ik iets accepteer dat niet klopt.** Niet gedaan. Ik fix het achteraf, of ik stuur bij in de sessie zelf. Een agent reageert traag en indirect op een opmerking. Mijn ontwerpkeuzes staan wel als ADR in de specs van Timebook, maar waarom ik iets accepteerde, staat nergens.
- **Eerst zelf de opdracht lezen.** Gedaan in week 10 en 11 (weeklus, rij D).
- **Wijzigingen kunnen uitleggen.** Gedaan in week 10 en 11, en de draad ben ik daar niet kwijtgeraakt. Sinds de specs controleer ik op een ander niveau: niet meer elke wijziging in de code, maar of de specs en de architectuur kloppen.

### Waar zit mijn vak

In peillus D schreef ik als spanning: als AI het bouwen doet, waar zit dan mijn eigen vak? Daar heb ik nu een antwoord op. Mijn vak zit in de context die ik heb, en in het samenbrengen van de wens en de code. Dat gaat via twee wegen. In het gesprek kom ik van de stakeholder naar het probleem. Met AI en mijn eigen kennis kom ik van het probleem naar de oplossing.

### Richting

Verder groeien als brug tussen wens en code: van gesprek naar spec, en van spec met AI naar een oplossing.
