# KSeF bez chaosu

Polska strona sprzedażowa jednego e-booka PDF. Działa jako statyczna strona, bez instalacji zależności i bez procesu budowania.

## Podgląd lokalny

W katalogu repozytorium uruchom:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

Na tej samej maszynie strona odpowiada pod adresem `http://localhost:3000`. Przekierowanie zakupu działa w Netlify lub w lokalnym podglądzie `netlify dev`.

## Ustawienia sprzedaży

1. Wszystkie przyciski „Kup teraz” prowadzą do `/kup`. Adres oferty Naffy możesz zmienić w regule w pliku [public/_redirects](public/_redirects).
2. Cenę wyświetlaną obok przycisku ustawiasz w [public/index.html](public/index.html) w elemencie `#cena`. Utrzymuj ją zgodną z ceną w Naffy.
3. Pełny PDF, płatności i dostawę skonfiguruj w Naffy. Tam zweryfikuj potwierdzenie zakupu i możliwość pobrania pliku.
4. W pliku [public/sprzedaz.js](public/sprzedaz.js) możesz podać dane sprzedawcy, e-mail i adresy HTTPS dokumentów. Stopka wyświetla uzupełnione pozycje.

## Publikacja

W Netlify podłącz repozytorium i pozostaw komendę budowania pustą. Plik [netlify.toml](netlify.toml) ustawia `public` jako katalog publikacji. Przy ręcznym przesyłaniu opublikuj wyłącznie zawartość `public`.

W publicznych materiałach są okładka oraz obrazy stron 8, 14 i 23. Pełnego e-booka, prezentacji i dokumentu opisowego nie dołączaj do repozytorium ani do katalogu publikacji.
