# Aromiq (React + ASP.NET Core)

Requirements: Node.js LTS, .NET SDK (project targets net10.0).

## Before you start (once)
1. `backend\PerfumeApi\appsettings.json`: change "AdminPassword" to your own password.
2. `frontend\src\config.js`: put your real WhatsApp number in `whatsapp`
   (country code + number, no "+", no spaces, no leading 0).

## 1. Run the API (terminal 1)
```
cd backend\PerfumeApi
dotnet run --urls "http://localhost:5000"
```
The first run needs internet once (it downloads the LiteDB database package).

## 2. Run the website (terminal 2)
```
cd frontend
cmd /c npm install
cmd /c npm run dev
```

## Open
- Website:     http://localhost:5173   (perfumes, sizes, prices, cart, order on WhatsApp)
- Owner page:  http://localhost:5000/admin   (log in with your password)

## How customers order
Add perfumes (with the size they want) to the cart, then press "Send order on WhatsApp".
WhatsApp opens with the whole order and the total already written.

## Owner page
Add a perfume, upload its photo, set a price and stock for each bottle size,
edit prices, delete perfumes. Refresh the website to see the changes.

## Database
Built-in LiteDB database, no server and no SQL: one file,
`backend\PerfumeApi\aromiq.litedb`, created automatically on the first run
with 4 sample perfumes. Each perfume is one document that contains its sizes:
`{ Name, Brand, Description, ImageUrl, Sizes: [ { SizeMl, Price, Stock } ] }`
To start again from scratch, stop the API and delete `aromiq.litedb`
(and `aromiq-log.litedb` if it exists).
Uploaded photos are saved in `backend\PerfumeApi\wwwroot\uploads`.
