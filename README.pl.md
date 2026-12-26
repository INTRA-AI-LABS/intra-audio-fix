# INTRA AUDIO FIX

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25661100.svg)](https://doi.org/10.5281/zenodo.25661100)

**INTRA AI LAB — Research & Technology**

Lekkie rozszerzenie Safari ograniczające problem
opóźnionego rozpoczęcia rejestracji dźwięku w ChatGPT.

## Zasada działania

Rozszerzenie wyłącza mechanizm redukcji echa
(echoCancellation) w żądaniach przechwytywania dźwięku
WebRTC, zachowując pozostałe ustawienia aplikacji.

Rozwiązanie opracowano na podstawie eksperymentów
dotyczących działania mikrofonu w Safari.

## Właściwości

- Minimalna ingerencja w mechanizmy WebRTC.
- Działanie ograniczone do chatgpt.com.
- Brak dodatkowych żądań sieciowych mechanizmu naprawczego.
- Polski i angielski interfejs aplikacji.
- Przetwarzanie lokalne.

## Ograniczenia

Wyłączenie redukcji echa może wpływać na jakość dźwięku.
Wyniki uzyskano w ograniczonym środowisku testowym.

Projekt niezależny, niepowiązany z Apple ani OpenAI.

## Autor

Norbert Snopek
INTRA AI LAB — Research & Technology

ORCID: https://orcid.org/0009-0002-5919-5802

Licencja MIT.
Copyright (c) 2026 Norbert Snopek.
