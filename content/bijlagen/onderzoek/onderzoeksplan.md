---
title: Onderzoeksplan
slug: /bijlagen/onderzoek/plan
section: bijlagen
folder: Onderzoek urenregistratie
order: 1
---
Ik heb aan Copilot gevraagd om het Word-bestand om te zetten in markdown, dus dit is het.

Dit is de nieuwste versie, dus het heeft al de verbeterde hoofdvraag en criteria

Dit bestand is gemaakt om te delen met {{naam:1}}, om feedback te krijgen over het onderzoeksplan

---

# Onderzoeksplan

| | |
|---|---|
| **Onderzoek** | Urenregistratieoplossing voor de stafafdelingen van Florys Groep |
| **Project** | Ontwikkeling urenregistratiemodule stafafdelingen |
| **Opdrachtgever** | {{naam:4}} (Manager Business Support & IT) |
| **Onderzoeker** | {{naam:5}} |

> [!NOTE]
> Dit is de korte versie van het onderzoeksplan. De volledige uitwerking staat in de onderzoeksrepo en in de uitwerking voor school.

---

## Probleem

Marketing, HR en Business Control hebben geen gezamenlijke urenregistratie. Uren staan nu op verschillende plekken, onder meer in **Exact** en **Excel**. De aanleiding is een signaal vanuit Marketing.

Een nieuwe oplossing werkt alleen als medewerkers hem ook invullen. Managers, facturatie en de directie moeten bovendien de ureninformatie krijgen die zij nodig hebben.

## Doel

Een onderbouwd advies en een werkend prototype voor één urenregistratie binnen het Microsoft-platform. Vóór **januari 2027** gaat de oplossing live, of is ze ver genoeg uitgewerkt om verder te ontwikkelen.

> Adoptie en gebruiksgemak wegen zwaarder dan technische complexiteit.

---

## Hoofdvraag

> ***Welke inrichting van één urenregistratie binnen het Microsoft-platform van Florys Groep geeft Marketing, HR en Business Control één werkwijze en één bron voor ureninformatie?***

Met *inrichting* bedoelen we welke gegevens worden vastgelegd, hoe dat gebeurt, en op welke component en opslag. Adoptie door de invullers weegt het zwaarst. Daarna volgt of afnemers niets missen.

## Deelvragen

1. Hoe registreren medewerkers nu hun uren, en wat maakt dat lastig of eenvoudig?
2. Welke beslissingen van managers, facturatie en directie steunen op ureninformatie, en welke gegevens zijn daarvoor nodig?
3. Welke registratiewijze en welke minimale gegevensset zijn voor medewerkers het eenvoudigst en dekken toch die beslissingen?
4. Aan welke eisen moet één gezamenlijke werkwijze voldoen op het gebied van rapportage, toegang en privacy, historie en beheer?
5. Welke Microsoft-component en welke opslag passen het best bij die eisen?
6. Gebruiken medewerkers de oplossing in een echte werkweek, en ondersteunt ze de beslissingen van de afnemers?

---

## Aanpak

- **Eerst het proces, dan de techniek.** Eerst kijken we hoe uren nu worden geregistreerd en gebruikt. Pas daarna kiezen we een component en opslag.
- **Kijken naar wat mensen doen.** We kijken mee op het moment dat medewerkers hun uren invullen en zij houden een week een kort dagboek bij. Dat levert een nulmeting op van invultijd, volledigheid en tijdigheid.
- **Elk gegeven heeft een doel.** We leggen alleen vast wat iemand gebruikt voor een beslissing of verantwoording. Afnemers bespreken daarvoor een echt rapport of een echte factuur.
- **Vroeg toetsen met echte uren.** Een klikbaar prototype wordt getest met de eigen uren van de vorige week. Daarna volgt een pilot in echte werkweken naast de huidige werkwijze.
- **Vertrouwelijk.** Medewerkers doen vrijwillig mee via hun eigen manager. Alleen bevindingen per afdeling, en niet per persoon, worden gedeeld met {{naam:4}}.

```mermaid
flowchart LR
    DV12["Deelvragen 1 en 2<br/>Huidige situatie en nulmeting"] --> DV3["Deelvraag 3<br/>Registratiewijze en gegevensset"]
    DV3 --> B1{{"B1<br/>Gegevensset en functionele eisen"}}
    B1 --> DV45["Deelvragen 4 en 5<br/>Eisen, component en opslag"]
    DV45 --> B2{{"B2<br/>Component en opslag"}}
    B2 --> B3{{"B3<br/>Opleverpakket, vrijgave bouw en pilot"}}
    B3 --> BOUW["Bouw prototype"]
    BOUW --> DV6["Deelvraag 6<br/>Pilot in echte werkweken"]
    DV6 --> B4{{"B4<br/>Ingebruikname, doorontwikkelen of stoppen"}}
```

---

## Hoe we toetsen of de oplossing beter is

We meten de huidige werkwijze **vóórdat** er iets verandert, en daarna de nieuwe oplossing tijdens de pilot op dezelfde manier. De nieuwe oplossing is beter als ze de vergelijking met de huidige werkwijze doorstaat.

### Wat we meten

| Meting | Wat het is | Huidige werkwijze (nulmeting) | Nieuwe oplossing (pilot) |
|---|---|---|---|
| **Volledigheid** | Aandeel werkdagen waarop uren zijn vastgelegd | Dagboek en bestaande registraties | Gegevens uit het prototype |
| **Tijdigheid** | Aandeel registraties dat uiterlijk de volgende werkdag is vastgelegd | Dagboek en bestaande registraties | Moment van opslaan in het prototype |
| **Invultijd** | Minuten per week die registreren kost | Dagboek en meekijken met een timer | Tijd tussen openen en opslaan |
| **Gebruiksgemak** | SUS-score van 0 tot 100 | SUS over de huidige werkwijze | SUS over het werkende prototype |

De **SUS** (System Usability Scale) is een vragenlijst met tien vaste stellingen. We gebruiken bij elke meting exact dezelfde Nederlandse versie. Als referentie geldt **68**, het gemiddelde uit veel studies. Na prototyperonde 1 nemen we de SUS ook af, maar alleen als eerste indicatie.

### Wanneer de oplossing beter is

| Criterium | Norm |
|---|---|
| **Naleving** | Volledigheid en tijdigheid zijn minstens gelijk aan de nulmeting |
| **Invultijd** | Niet hoger dan bij de nulmeting, tenzij het verschil is verklaard en geaccepteerd |
| **Gebruiksgemak** | De gemiddelde SUS is hoger dan bij de huidige werkwijze en minstens 68 |
| **Zonder uitleg te gebruiken** | Twee nieuwe gebruikers registreren zonder hulp, of de blokkades zijn opgelost |
| **Afnemers missen niets** | Elke afnemer kan met een rapport uit de pilotgegevens de eigen beslissing nemen, of noemt wat ontbreekt. Het rapport wordt vergeleken met het huidige rapport |

> [!IMPORTANT]
> **Kanttekeningen.** We rekenen per persoon, maar rapporteren per afdeling. Met twee of drie deelnemers per afdeling is een statistische toets zinloos, dus lezen we verschillen als indicatie. De nulmeting steunt deels op wat deelnemers zelf rapporteren en de pilot meet rechtstreeks in het prototype. Verschillen tussen die twee benoemen we in het advies.

---

## Besluitmomenten

| Moment | Besluit | Beslisser |
|---|---|---|
| **B1** | Minimale gegevensset en functionele eisen | {{naam:4}}, na akkoord van de afnemers |
| **B2** | Component en opslag binnen het Microsoft-platform | {{naam:4}}, met advies van {{naam:12}} |
| **B3** | Opleverpakket akkoord, vrijgave voor bouw en pilot | {{naam:4}} |
| **B4** | Ingebruikname, verder ontwikkelen of stoppen | {{naam:4}}, met Marketing, HR en Business Control |

---

## Planning

| Periode | Activiteit (Topdesk) | Deelvragen | Uren |
|---|---|---|---:|
| 12–16 oktober | Analyse & Interviews | 1, 2 | 15 |
| 19–23 oktober | Onderzoek & Ontwerp | 3 (B1) | 15 |
| 26 oktober – 13 november | Ontwikkeling Prototype | 4, 5 (B2, B3), bouw | 40 |
| 16–20 november | Testen & Verbeteren | 6 | 15 |
| 23–27 november | Documentatie & Advies | advies (B4) | 5 |
| | | **Totaal** | **90** |

```mermaid
gantt
    title Planning onderzoek urenregistratie 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    excludes weekends

    section Analyse
    Analyse en interviews (DV 1, 2)       :a1, 2026-10-12, 5d
    section Ontwerp
    Onderzoek en ontwerp (DV 3, B1)       :a2, 2026-10-19, 5d
    section Prototype
    Ontwikkeling prototype (DV 4, 5, B2, B3, bouw) :a3, 2026-10-26, 15d
    section Test
    Testen en verbeteren (DV 6)           :a4, 2026-11-16, 5d
    section Advies
    Documentatie en advies (B4)           :a5, 2026-11-23, 5d
```

> [!WARNING]
> Op twee punten vraagt het plan meer kalendertijd dan deze planning: de **nulmeting** en de **pilot** hebben elk minstens twee werkbare weken nodig.

---

## Opleveringen

- [ ] Analyse van de huidige situatie, met nulmeting
- [ ] Minimale gegevensset met functionele en technische eisen
- [ ] Onderbouwde keuze voor component en opslag
- [ ] Werkend prototype, getest in een pilot
- [ ] Advies voor verdere ontwikkeling, ingebruikname en beheer