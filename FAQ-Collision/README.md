# FAQ Collision

Przed zasileniem bazy wiedzy asystenta wyszukuje podobnie sformułowane pytania o różnych odpowiedziach. Wynik to lista do ręcznej kontroli.

## Szybki start

node scan.mjs faq.json (Node 20+). Podobieństwo Jaccarda na zbiorach słów. Próg domyślny 0,6. Dla małych baz, koszt porównania rośnie kwadratowo.

Test: `node test.mjs`

Na później: obsługa dat obowiązywania instrukcji.

Wojciech Żydek · grudzień 2026 · projekt portfolio przygotowany z pomocą Codex.
