---
title: Weeklus week 12 (16 - 20 nov)
slug: /bewijs/weeklussen/week-12
section: 3
series: weeklussen
label: Week 12
order: 12
aliases: ["weeklus week 12"]
---
# Weeklus week 12 (16 - 20 nov)

Ingevuld: vr 20 nov. Achteraf ingevuld: nee

Vorige week uitproberen: in week 12 minstens een halfuur nadenken over mijn AI-werkwijze (doel D) en opschrijven wat ik anders kan doen om efficiënter te werken. Gedaan: ja.

Ik deed dit op woensdag, mijn schooldag, en besteedde er 1 à 2 uur aan, misschien meer. Ik keek naar OpenSpec en paste het toe op de codebase van het prototype, zie blok 2. In mijn vrije tijd, los van de stage, meldde ik ook een fout in OpenSpec ([issue #2271](https://github.com/Fission-AI/OpenSpec/issues/2271)), die de maintainer oploste.

## 1. Log

| Doel | Deze week | Bewijs |
| --- | --- | --- |
| [A Afstemmen](../peillussen/doel-a.md#peiling-2-week-12-het-verschil-met-week-8) | Afstemming {{naam:1}}: geen. Het product laten zien aan {{naam:4}} lukte vr 13 nov niet, want er was geen tijd. Op do 19 nov wel. Zijn feedback: het invoerscherm is te groot en spreekt iemand die uren invult niet aan. De koppeling met Entra moet ik nog goed bespreken met {{naam:12}}. Vragen dezelfde week gesteld: 0. Opgespaard: 0. Gesprek halverwege met {{naam:4}}: nog niet gepland | [gesprek 6](../../gesprekken/gesprekken.md#gesprek-6-het-prototype-laten-zien), [feedbacklog](../../feedback/feedbacklog.md) F-07 |
| [B Inschatten](../peillussen/doel-b.md#peiling-2-week-12-het-verschil-met-week-8) | Testweek: het prototype alleen zelf getest, nog niemand anders. Vooral verbeterd. Het invoerscherm heb ik na de feedback van {{naam:4}} in een ochtend herontworpen met Claude Design en dezelfde middag gebouwd | prototype, [taaklog](../taaklog.md) rij 6 |
| [D AI-workflow](../peillussen/doel-d.md#peiling-2-week-12-het-verschil-met-week-8) | Codebase van het prototype omgezet naar specs met OpenSpec | specs in de codebase van het prototype |
| [C Perspectief](../peillussen/doel-c.md#peiling-2-week-12-het-verschil-met-week-8) | - | - |

## 2. Moment van de week

Raakt aan: doel D (AI-workflow).

### Wat er gebeurde

Op woensdag keek ik naar OpenSpec, een tool voor spec-driven development. Daarbij leg je eerst in specs vast wat de software moet doen, en daarna bouwt de AI. Ik kwam OpenSpec vorige week al tegen. Deze week zette ik de hele codebase van het prototype om naar specs. Dat kan, omdat OpenSpec ook werkt op een bestaande codebase (brownfield).

Ik dacht dat dit een goede richting is voor hoe ik in de toekomst werk. Het omzetten zelf voelde als een taak, gewoon uitvoerend werk (3). Het gevolg: bij verdere ontwikkeling voorkom ik dat de scope ongemerkt groeit. Een LLM bouwt dan bijvoorbeeld geen hele API-implementatie waar niemand om vroeg. Ik houd ook de controle. Wil ik iets toevoegen dat tegen een oude spec ingaat, dan moet ik daar eerst over nadenken, in plaats van het gewoon te bouwen.

### De ander en de tegenstem

Tegenstem: "Het was de testweek, en nog geen gebruiker had het prototype geprobeerd. Toch ging je een nieuwe werkwijze uitproberen. Dat het een goede richting is, is nu nog een gevoel. Je hebt het niet getest."

## 3. Feedback

Deze week stelde ik zelf geen feedbackvraag. Wel kreeg ik feedback van {{naam:4}} toen ik het product liet zien. Die heb ik dezelfde week verwerkt in het invoerscherm. Een collega van R&D, een gebruiker en de projectmanager heb ik nog niets gevraagd.

In de [feedbacklog](../../feedback/feedbacklog.md): F-07.

## 4. Volgende week

Uitproberen (wat, wanneer, met wie): het gesprek halverwege met {{naam:4}} inplannen, en een gesprek met {{naam:12}} over de koppeling met Entra. Daarnaast begin ik aan het advies voor de organisatie, zodat daarna alles snel geregeld kan worden.

Vraag die ik niet laat liggen (agenda volgende afstemming): hoe koppelen we de applicatie aan Entra? Die vraag leg ik voor aan {{naam:12}}.

### Terugblik

Ik ben tevreden dat ik me aan het plan hield om deze week te testen. Meer groei was mogelijk bij het testen zelf: in de testomgeving kwam ik er niet aan toe. Dat moet nu volgende week, ook al is die week bedoeld voor testen en documenteren.
