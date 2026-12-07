---
title: "Samenvatting intake met {{naam:4}}"
slug: /bijlagen/onderzoek/opdrachtgever-intake-samenvatting
section: bijlagen
folder: Onderzoek urenregistratie
order: 6
---
# Samenvatting intake met {{naam:4}}

- Gesprekspartner: {{naam:4}} (Manager Business Support & IT, opdrachtgever en bedrijfsbegeleider)
- Wanneer: vrijdag 16 oktober (week 7)
- Vorm: gesprek langs de gespreksopzet, geen opname, uit mijn aantekeningen
- Fase in het onderzoek: fase 0, vervolg op het korte gesprek
- Teruggelegd bij de gesprekspartner: nee
- Leidraad: [leidraad voor de intake](opdrachtgever-intake-leidraad.md)
- Bron: onderzoeksrepo urenregistratieoplossing, de samenvattingen van de bevindingen en de sectie over feedback uit het gespreksverslag, onder de echte naam van de gesprekspartner

Veel punten uit de gespreksopzet heb ik overgeslagen, omdat de andere stakeholders daar al informatie over hadden gegeven. Niet gesteld: planning en ureninschatting, historische gegevens, gevoeligheden en scope.

## Aanleiding

- Er werd een stageopdracht voor mij gezocht. Gesprekken met {{naam:10}} en {{naam:8}} leidden tot dit onderwerp.

## Wat "live" betekent

- De autorisatie is goed geregeld: wat een manager ziet, wat een invuller ziet, waar dat overlapt en wat er met schillen gebeurt.
- Meerdere afdelingen kunnen het daadwerkelijk gebruiken.

## Techniek

- Microsoft-integratie betekent: niet bouwen op een platform als Supabase, maar op Azure, met aanmelden via Entra.
- Een dure database is niet per se nodig. Het kan bijvoorbeeld ook met localStorage en een cache, omdat er waarschijnlijk niet veel records zijn. De opslagvorm moet wel te verantwoorden zijn.

## Feedback op mijn werkwijze

{{naam:4}} gaf veel feedback op mijn werkwijze:

- Ik werk zeer zelfstandig. Ik moet vaker aan {{naam:1}} (begeleider) en aan {{naam:4}} (opdrachtgever) terugkoppelen waar ik mee bezig ben, en om feedback vragen.
- Ik moet me niet onder druk laten zetten door stakeholders.
- Technische besluiten bespreek ik met {{naam:1}}, {{naam:4}} en de adviseur werkplek en security van Business Support & IT, om geen tunnelvisie te krijgen.

## Nog open

- Wat {{naam:4}} met "schillen" bedoelt.
- Hoe lokale opslag samengaat met uren van alle afdelingen op één plek en met jaren terugkijken.
- Niet besproken: succesbeeld en beeld van mislukking, planning en ureninschatting, scope (inclusief Support), historische gegevens en gevoeligheden.
- Vragen uit eerdere gesprekken die bij {{naam:4}} liggen: doorbelasting van de TOPdesk-uren van Business Support & IT, uren en begroting, waarom HR geen toegang had tot Exact.
