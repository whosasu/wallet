# Wallet

A personal card wallet for iPhone. One HTML file, no build step. The only thing it contacts is its own login service, and only for people who make an account.

It shows cards and balances. It does not connect to a bank and cannot move money. It is a personal project and is not made by, or connected to, Apple, any bank or any shop.

| File | What it is |
|---|---|
| `index.html` | The whole app: markup, styles, script, card art, icons |
| `intro.mp4` | The filmed wallet of the opening, with its transparency and a map of the front leather packed beside the picture |
| `manifest.json` | Name, colours and icons for Add to Home Screen |
| `icon-180.png`, `icon-512.png` | Home Screen icons |
| `sw.js` | Keeps a copy on the phone so the app opens in flight mode |

## Deploy

Upload the six files above to one folder on any static host with HTTPS. There is no build command.

## Add to Home Screen

1. Open the address in **Safari** on the iPhone.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **Wallet** from the Home Screen once while online. After that it also opens in flight mode.

The Home Screen app keeps its own data, separate from the Safari tab. Log in there to get your cards.

## Use

- **Account:** a name and a five digit PIN. Create it on the device that has the right cards, then log in on the others: logging in replaces the cards on that device. After that, changes travel both ways, also those made without internet.
- **Opening film:** the film holds only the wallet. The cards in it are your own, up to six, in the same order as on Home, and they land in their own places. It is left out when Reduce Motion is on. If iPhone blocks the film in Low Power Mode, only the cards fly in.
- **Card panel:** tap the front card. Swipe the card sideways for the next one, pull down to close.
- **Home stack:** shows up to six cards. Tap a card behind the front one to bring it forward, drag sideways to change card, tap the front card to open it.
- **Loyalty card:** open the Rema 1000 card, add your customer number, and it is drawn as a barcode for the till (Code 128).
- **Pay:** hold the ring to make a demo payment with the demo card. A web app cannot reach the iPhone card reader, so for real cards the button opens Apple Wallet.
- **Add card:** pick a design and enter the last four digits. The app never asks for a full card number or CVC.
- **Scan a card:** in Add card, choose a screenshot of your card in Apple Wallet (or a photo) and crop it to just the card. It becomes the card's face. Numbers are not read from it, you type them. To change it later: Edit card > Change face.
- **Import:** choose a file exported from your bank. Reads CSV, TXT, XLSX, OFX, QFX, QIF and CAMT.053 XML. Importing an overlapping period again skips what is already there.
- **Cards:** swipe right to move a card up, left to move it down, hold to flip.
- **Editor:** tap the balance three times, or go to Profile > Editor.
- **Currency:** Profile > Currency. Balances are kept in NOK and converted at a rate you set yourself.

## Good to know

- Without an account everything stays in `localStorage` on the device. Nothing is uploaded and there is no backup.
- With an account, one copy of the cards (scanned faces included), history and settings is kept in a private Supabase database that only the login service can read. Full card numbers of real cards are never asked for. A scanned face is saved as you crop it, so leave out a picture that shows a full number.
- A name and five digits is lighter protection than an email login. Five wrong tries lock logging in for 5 minutes, and longer each time. A forgotten PIN can't be recovered.
- The PIN is asked for every time the app opens and after five minutes away. Turn that off in Profile > Account.
- Log out removes the cards from that device and keeps them in the account.
- Freezing a real card only marks it in this app. Block the card itself in your bank app.
- The cards, names and amounts it starts with are made up. The demo card number starts with 8 and fails the card checksum on purpose, so it cannot be used to pay.
- Names, logos and card designs belong to their owners.

- Tap the version number in Profile to see the screen sizes iPhone gives the app. Useful if something sits wrong at the edges.

## Release a new version

Change `VERSION` in `index.html` and `CACHE` in `sw.js`, then upload again. If the film changes, also change the number after `intro.mp4?` in both files.
