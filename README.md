# SELAH 3.0
Slovenská webová aplikácia na čítanie a porovnávanie biblických textov. Má denník, modlitby, záložky, čítanie systémovým hlasom a export do JSON. Nevyžaduje používateľský účet.

## Spustenie
V priečinku spusti `python3 -m http.server 8000` a otvor http://localhost:8000/. Pre webovú inštaláciu použi HTTPS. Na GitHub Pages vyber vetvu main a koreňový priečinok. Pri aktualizácii zmeň verziu úložiska v sw.js aj index.html. SELAH.html je samostatná kópia na čítanie bez servera.

## Súkromie
Zápisy zostávajú v miestnom úložisku prehliadača. Pred zmenou adresy alebo zariadenia ulož zálohu cez Viac. Obsahuje osobné údaje bez šifrovania. Neposielaj ju do repozitára. Hlasové čítanie môže používať sieťové služby zariadenia.

## Texty
- SSV, Spolok svätého Vojtecha, Trnava. Elektronická verzia Peter Michalík a Zdenko Podobný, OpenSong 2010. Použitie v čítačke podľa povolenia na https://sk-spell.sk.cx/biblia-sk/
- Biblica® Nádej pre každého, verejne dostupné™. Copyright © 1993, 2023 Biblica, Inc. Nezmenený text z https://ebible.org/find/details.php?id=slk pod licenciou https://creativecommons.org/licenses/by-sa/4.0/
- Bible kralická 1613 a World English Bible sú vo verejnej doméne. https://ebible.org/ces1613/ a https://ebible.org/engwebp/
- Úplné oznámenia sú v aplikácii v časti Preklady a licencie. Číslovanie sa môže medzi prekladmi líšiť. Povolenia k jednotlivým textom sa posudzujú samostatne.
