# Wallet

A personal card wallet for iPhone. One HTML file, no build step, no requests to other sites.

It shows cards and balances. It does not connect to a bank and cannot move money. It is a personal project and is not made by, or connected to, Apple, any bank or any shop.

| File | What it is |
|---|---|
| `index.html` | The whole app: markup, styles, script, card art, icons |
| `intro.mp4`, `intro.jpg` | The 3D opening film, and the still used when a film can't play |
| `manifest.json` | Name, colours and icons for Add to Home Screen |
| `icon-180.png`, `icon-512.png` | Home Screen icons |
| `sw.js` | Keeps a copy on the phone so the app opens in flight mode |

## Deploy

Upload the seven files above to one folder on any static host with HTTPS. There is no build command.

## Add to Home Screen

1. Open the address in **Safari** on the iPhone.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **Wallet** from the Home Screen once while online. After that it also opens in flight mode.

The Home Screen app keeps its own data, separate from the Safari tab. Set up your cards after installing.

## Use

- **Opening film:** tap anywhere to skip it. It is left out when Reduce Motion is on. In Low Power Mode, iPhone may block it, and a still picture shows instead.
- **Home stack:** tap a card behind the front one to bring it forward, drag sideways to change card, tap the front card to open it.
- **Loyalty card:** open the Rema 1000 card, add your customer number, and it is drawn as a barcode for the till (Code 128).
- **Pay:** hold the ring to make a demo payment with the demo card. A web app cannot reach the iPhone card reader, so for real cards the button opens Apple Wallet.
- **Add card:** pick a design and enter the last four digits. The app never asks for a full card number or CVC.
- **Import:** choose a file exported from your bank. Reads CSV, TXT, XLSX, OFX, QFX, QIF and CAMT.053 XML. Importing an overlapping period again skips what is already there.
- **Cards:** swipe right to move a card up, left to move it down, hold to flip.
- **Editor:** tap the balance three times, or go to Profile > Editor.
- **Currency:** Profile > Currency. Balances are kept in NOK and converted at a rate you set yourself.

## Good to know

- Everything is stored in `localStorage` on the phone. Nothing is uploaded. Deleting the app deletes the data, and there is no backup.
- Log out only hides the app behind a start screen. It is not a lock and there is no password.
- Freezing a real card only marks it in this app. Block the card itself in your bank app.
- The cards, names and amounts it starts with are made up. The demo card number starts with 8 and fails the card checksum on purpose, so it cannot be used to pay.
- Names, logos and card designs belong to their owners.

## Release a new version

Change `VERSION` in `index.html` and `CACHE` in `sw.js`, then upload again.
