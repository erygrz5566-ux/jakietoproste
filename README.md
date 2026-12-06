# KSeF bez chaosu

Polska strona sprzedażowa jednego e-booka PDF. Działa jako statyczna strona, bez instalacji zależności i bez procesu budowania.

## Podgląd lokalny

W katalogu repozytorium uruchom:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

Na tej samej maszynie strona odpowiada pod adresem `http://localhost:3000`.

## Uruchomienie sprzedaży

1. Dodaj produkt cyfrowy w Naffy, Easycart lub innej platformie z płatnościami i automatycznym dostarczaniem produktów cyfrowych. Prześlij tam pełny PDF jako plik dostępny dla kupujących.
2. W pliku [public/sprzedaz.js](public/sprzedaz.js) uzupełnij `linkKoszyka` adresem HTTPS gotowego koszyka, `cenaWGroszach` ceną w groszach i `sposobDostawy` potwierdzonym opisem odbioru pliku. Wszystkie przyciski „Kup teraz” prowadzą do koszyka, gdy te trzy wartości są uzupełnione. W trybie demonstracyjnym strona nie wysyła zamówień ani nie przyjmuje danych płatniczych.
3. Uzupełnij w tym samym pliku dane sprzedawcy, e-mail oraz adresy HTTPS regulaminu, polityki prywatności i informacji o prawach konsumenta.
4. Sprawdź zgodność ceny na stronie i w koszyku. Zweryfikuj płatność, potwierdzenie i pobranie pełnego PDF-u w trybie testowym dostawcy przed opublikowaniem oferty.

## Publikacja

W Netlify podłącz repozytorium i pozostaw komendę budowania pustą. Plik [netlify.toml](netlify.toml) ustawia `public` jako katalog publikacji. Przy ręcznym przesyłaniu opublikuj wyłącznie zawartość `public`.

W publicznych materiałach są okładka oraz obrazy stron 8, 14 i 23. Pełnego e-booka, prezentacji i dokumentu opisowego nie dołączaj do repozytorium ani do katalogu publikacji.
