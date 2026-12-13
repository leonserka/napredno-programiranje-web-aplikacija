# Lab 6 — Express i MongoDB

React dohvaća kategorije, proizvode i detalje iz Express API-ja. Express koristi Mongoose za čitanje kolekcije `products` u bazi `lab6`. Košarica i modal rade kao u labu 5.

## Pokretanje

Pokreni lokalni MongoDB na portu 27017. Za drugu instancu ili Atlas postavi `MONGODB_URI` u datoteci `.env` s nazivom baze u adresi.

Iz mape projekta u CMD-u:

```cmd
cd lab6
npm install
npm run import-products
npm start
```

U drugom terminalu, iz korijena projekta:

```cmd
cd lab6
npm run dev
```

Otvori [aplikaciju](http://127.0.0.1:1237). Express API sluša na portu 3006. Za pokretanje izgrađene aplikacije, `npm run build` pa `npm start` i otvori [port 3006](http://127.0.0.1:3006).

## Test API-ja u Thunder Clientu

U VS Codeu otvori [Thunder Client](https://marketplace.visualstudio.com/items?itemName=rangav.vscode-thunder-client) pa u **Collections → … → Import** odaberi `lab6/openapi.json`. Za ručni test odaberi **New Request**, metodu **GET** i dodaj putanju iz tablice iza `http://127.0.0.1:3006`.

Za detalje prvo pošalji zahtjev **Proizvodi**, kopiraj `id` iz jedne stavke i upiši ga kao parametar `id` u zahtjevu **Detalji proizvoda**. Za test filtriranja u **Query** dodaj parametar `category` s vrijednošću `Povrće`.

| Zahtjev | Vraća |
| --- | --- |
| `GET /api/categories` | Kategorije iz kolekcije |
| `GET /api/products` | Sve proizvode uz opcionalni parametar `category` |
| `GET /api/products/:id` | Jedan proizvod prema MongoDB ID-u |

`GET /api/products/abc` treba vratiti **400** za neispravan ID. Za valjani ID koji ne postoji, npr. `000000000000000000000000`, očekuje se **404**.

## Podaci

`server/data/open-prices.json` sadrži 12 stvarnih zapisa o prehrambenim proizvodima i zabilježenim cijenama u EUR iz javnog skupa [Open Prices by Open Food Facts](https://huggingface.co/datasets/openfoodfacts/open-prices), objavljenog pod [licencom ODbL](https://openfoodfacts.github.io/open-prices/guides/data/#license). Podaci su razvrstani za potrebe laba, a `sourcePriceId` čuva ID izvornog zapisa. U detaljima je vidljiv datum zabilježene cijene.

`npm run import-products` uvozi podatke u MongoDB i pri ponovnom pokretanju ažurira postojeće zapise po barkodu. API čita iz MongoDB-a, a datoteka služi za početni uvoz.
