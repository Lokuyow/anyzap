# anyzap
[![NPM](https://img.shields.io/npm/v/anyzap.svg)](https://www.npmjs.com/package/anyzap)

Zap anything from anywhere, and view the Zaps it received, in one widget. Works for Nostr accounts, posts and articles, and for web pages and relays.

**[Set it up on this page](https://lokuyow.github.io/anyzap/)** without writing any HTML: paste what should be zapped, choose how it looks, and get code for your site, or a link and a QR code if you have none. You need no account for that, and nothing has to be published on Nostr.

**[設定ページ](https://lokuyow.github.io/anyzap/)** で、IDやURLを貼って見た目を選ぶだけで、サイトに貼るコードか、配れるリンクとQRコードができます。ログインも、Nostrへの投稿も要りません。

## Usage

### The received Zaps and a button

```html
<any-zap target="npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"></any-zap>
<script src="https://cdn.jsdelivr.net/npm/anyzap@1" async></script>
```

This shows the five newest Zaps in the page itself, as cards in the color of their amount. "Show more" adds older ones, ten at a time. Text inside the element becomes the text of the button.

Two attributes make it smaller: `show="row"` puts the newest Zaps in a single line, and a press on them opens the whole list. `show="button"` leaves only the button.

### Any button of your own

```html
<button data-anyzap-target="npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3">Zap ⚡</button>
<script src="https://cdn.jsdelivr.net/npm/anyzap@1" async></script>
```

The script is needed once per page. Elements that are added later work too, without any further call.

### Every article of a blog

```html
<any-zap target="page" to="npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"></any-zap>
```

Put this into the template once. `page` stands for the page being viewed, so each article collects its own Zaps. The address comes from `<link rel="canonical">`, then `og:url`, then the address bar.

### Attributes

`<any-zap>` takes these names as they are. On any other element, put `data-anyzap-` in front, as in `data-anyzap-target`.

| Attribute | |
| --- | --- |
| `target` | What to zap and view: an npub, nprofile, note, nevent or naddr, the `https://` address of a web page, `page` for the page being viewed, or the `wss://` address of a relay. |
| `to` | The npub of who receives the Zaps. Required for web pages. Otherwise the default is the account itself, the author of the post, or the contact of the relay. If `target` is one account and `to` another, only the Zaps sent through such a button are listed. The account can be somebody else's: see [who receives the Zaps](#who-receives-the-zaps). |
| `relays` | (Optional) Comma-separated relays, which are then the only ones that receipts are read from and requested on. Without this, the widget goes by the recipient's own relay list: see [which relays are used](#which-relays-are-used). |
| `show` | (Optional, `<any-zap>` only) `list` (default) for the cards, `row` for a single line, or `button` for the button alone, which loads nothing until it is pressed. |
| `view` | (Optional) What a button opens first: `send` (default) for the form, `list` for the received Zaps. With Zaps on the page, the Zap button always opens the form. |
| `heading` | (Optional) Heading of the dialog. By default "Received Zaps". Either way, the form says what is zapped and who receives it. |
| `color` | (Optional) Color of the Zap button and of the main buttons in the dialog, as `#rgb` or `#rrggbb`. By default they are black on a light page and white on a dark one. It doesn't change the cards, whose colors stand for amounts. |
| `theme` | (Optional) `light` or `dark`. By default the widget follows the page: see [light and dark](#light-and-dark). |
| `amount-colors` | (Optional) `false` turns off the [colors by amount](#colors-by-amount). |
| `anonymous` | (Optional) Ticks "Zap anonymously" from the start. |
| `lang` | (Optional) `en` or `ja`. By default the visitor's language, or English. |
| `login` | (Optional) `false` keeps out the [login of the widget](#showing-ones-name-without-an-extension), and ignores any session saved by it. Extensions and anonymous Zaps still work. |

### From JavaScript

```sh
npm i anyzap
```

```js
import "anyzap"; // makes the elements on the page work

import { openZapDialog } from "anyzap";
openZapDialog({ target: "npub1..." });

document.querySelector("any-zap").open("list");
```

With the script tag, the same function is `window.anyzap.openZapDialog`.

`openZapDialog` also accepts these JavaScript-only options (in addition to the attribute names in camelCase):

| Option | |
| --- | --- |
| `signer` | `{ pubkey?, getPublicKey?(), signEvent(event) }` from your app. Overrides both the built-in login and NIP-07 extensions, and hides the login/change buttons. |
| `login` | `false` disables the built-in login (Nosskey / NIP-46) and ignores any session saved by it, while keeping NIP-07 and anonymous Zaps. Default: `true`. |
| `event` | A pre-fetched signed event for a `note`, `nevent` or `naddr` target. If valid and matching, relays aren't asked for the post again. |
| `profile` | A pre-fetched signed `kind: 0` event. Shown immediately if valid, while relays are still checked for newer versions. |

### With the login of your app

If people are logged in to your app, `<any-zap>` can sign with that account too. It has `signer` and `login` as properties, which mean the same as above. In Svelte 5, for example, they are written like attributes:

```svelte
<script>
  import "anyzap";

  let { user } = $props(); // your own login: undefined if nobody is logged in
  const signer = $derived(
    user && { pubkey: user.pubkey, signEvent: (event) => user.signEvent(event) },
  );
</script>

<any-zap target="npub1..." show="row" {signer} login={false}></any-zap>
```

Without a framework, it is `document.querySelector("any-zap").signer = { pubkey, signEvent }`. This also works before the script has loaded.

When the account changes, set a new object, or `undefined` once nobody is logged in. The next dialog uses it. One that is open keeps the account that it was opened with, and the Zaps in the page aren't loaded again. If `signer` has no `signEvent`, or a `pubkey` that isn't hex, the list stays, but the dialog doesn't open and the console says why.

## Appearance

### Light and dark

The widget goes by the page that it is in, not by the visitor's system setting, because many pages have only one look. It reads the color of the text where it stands: light text means a dark page. A medium gray could be on either, so then the background behind it decides. When the page changes that color, for example because a visitor switches it to dark, the widget changes along. The dialog has the look of the place where the button is.

If the text color doesn't tell, for example because the page sets it only on its paragraphs, say which it is with `theme="dark"` or `theme="light"`.

The widget in the page also takes over the page's font.

### Colors by amount

| From | Top row | Comment |
| --- | --- | --- |
| 100 sats | `#1565c0` | `#1e88e5` |
| 200 sats | `#00b8d4` | `#00e5ff` |
| 500 sats | `#00bfa5` | `#1de9b6` |
| 1,000 sats | `#ffb300` | `#ffca28` |
| 2,000 sats | `#e65100` | `#f57c00` |
| 5,000 sats | `#c2185b` | `#e91e63` |
| 10,000 sats | `#d00000` | `#e62117` |

These are the colors of nostr-zap-view, which follow the Super Chats of YouTube. Smaller amounts have none. Zaps of 5,000 sats and more are also drawn larger.

### Room in the page

The list keeps the height of two cards free while it loads, and shows the first Zaps together, so the page below it moves once, or twice if a relay is slow. To keep that room free even before the script has loaded, add this to the page:

```html
<style>any-zap:not(:defined) { display: block; min-height: 162px }</style>
```

### The name at the bottom of the dialog

The dialog ends with a small link to the [setup page](https://lokuyow.github.io/anyzap/) that reads "anyzap" and the version of the widget, which helps when reporting a problem. It is left out where the screen is low, such as on a phone on its side.

## How it works

- **Sending** follows [NIP-57](https://github.com/nostr-protocol/nips/blob/master/57.md). The Zap is signed with the visitor's [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md) extension, or with the account they [logged in](#showing-ones-name-without-an-extension) with. Without either, or if they choose to be anonymous, a throwaway key signs it. The form shows the name of an extension's account once they press a button for that, and doesn't ask the extension before. It is paid with a QR code, a copied invoice or, on devices with a touch screen, a wallet app that the visitor picks. If the browser has [WebLN](https://www.webln.guide/), there is a button for that too. Such a wallet is only asked when the visitor presses the button, because it may have a budget for the site and pay without asking.
- **Before sending,** the form says what everyone will be able to see.
- **The new Zap appears in the list** when the recipient's wallet publishes the receipt to one of the relays.
- **Profiles** are shown as soon as one relay answers and replaced whenever a newer version arrives. For the recipient, the relays they write to ([NIP-65](https://github.com/nostr-protocol/nips/blob/master/65.md)) are asked as well, and a Zap goes to the Lightning address in the newest profile found. If no relay sends their profile, the form says so and nothing can be sent, even if the browser has saved one. A profile passed in `profile` is enough, unless a newer one is known. Senders' profiles skip write relays once found on the profile relays.
- **Receipts are checked, but they are no proof of payment.** One whose Zap request isn't validly signed, or names another amount or recipient than it should, is left out. A receipt is still only the word of the recipient's wallet service, and some services sign receipts without checking who was paid.
- **Only receipts from the recipient's current wallet provider are verified.** Others get no color, and `<any-zap>` leaves them out of the page. After the last Zap, it links to them.
- **"unverified"** marks, among those others, receipts that name somebody else as the recipient, or aren't signed by a [well-known wallet service](src/wallets.ts). They can come from a wallet used earlier, or they can be fake. Receipts about the recipient from a well-known service carry no mark.
- **Posts with a `zap` tag:** if a post names one receiver, the Zap goes to them. If it asks for a split between several, the dialog says so and the whole Zap goes to the author.
- **A post that isn't found** can't be zapped, unless `to` names the recipient or the post is passed in `event`. An `nevent` can contain an author, but anyone can write any author there. So that only helps to find the post, on the relays its author writes to.
- **Web pages and relays** have no event on Nostr, and nobody has to publish one. The recipient's public key is all it takes. Their Zaps carry an `a` tag, `39735:<pubkey of the recipient>:<address>`. No NIP describes this, but [nostr-components](https://github.com/saiy2k/nostr-components) marks web pages the same way. For wallets such as Wallet of Satoshi that reject extra colons in `a` tags, the widget omits the scheme colon (and encodes any later colon as `%3A`) when sending, and reads both forms. Different spellings of an address count as one: `http` or `https`, a slash at the end, `utm_...` parameters, or a part after `#`. The recipient is part of the tag, so a new recipient starts a new list.

### Showing one's name without an extension

Nobody has to log in to send a Zap. Visitors without an extension, as on most phones, are anonymous unless they press "Log in to show my name" in the form. They can log in with [Nosskey](https://nosskey.app/) or a remote signer ([NIP-46](https://github.com/nostr-protocol/nips/blob/master/46.md)), but not by typing a secret key. This needs no change to your page.

- **Nothing is loaded for it before that press.** The screens are those of [keytten](https://www.npmjs.com/package/keytten), about 155 KB compressed, in a file of its own.
- **The login is for one site.** The browser keeps it in the storage of your site, also the connection to a signer app, which is asked for permission to sign Zap requests and nothing else. Scripts on your site can read what is kept there.
- **On the next visit** the form shows the name again without loading or asking anything. The file is loaded once that person sends a Zap or presses "Change", which is also where they log out.

The file is `dist/login.js`. From jsDelivr and unpkg the widget loads the one of its own version. With npm, your bundler makes a separate file of it if it splits code, as Vite and webpack do. If you host `anyzap.js` yourself, put `login.js` next to it. Where it can't be loaded, everything else still works.

If your site has a Content Security Policy, the login needs `script-src` for where that file is, `frame-src https://nosskey.app` for Nosskey and `connect-src wss:` for signer apps.

### Who receives the Zaps

Anyone can make a button, also one whose Zaps go to somebody else. A recipient only needs a Lightning address that supports Zaps in their Nostr profile, and doesn't have to agree to the button. The form always shows the recipient's name, which leads to their profile, and their Lightning address, or the public key if there is no such address. The page for a shared link always shows the public key as well. Only for relays is there more to check:

- **A relay with `to`** is asked for the `pubkey` in its information document ([NIP-11](https://github.com/nostr-protocol/nips/blob/master/11.md)). If that is somebody else, or if the relay names nobody or doesn't answer within 5 seconds, the form says so, and the visitor has to confirm the recipient before sending.
- **A relay without `to`:** the Zap goes to that `pubkey`. A contact isn't necessarily who takes the money, so the visitor has to confirm it here too.

### Which relays are used

Zap receipts live on relays, and the recipient's wallet publishes them where the Zap request says. When opening the dialog, the widget looks up the recipient's newest relay list (kind 10002, [NIP-65](https://github.com/nostr-protocol/nips/blob/master/65.md)) and wallet provider. So a recipient can change relays or wallets without anybody changing a button.

- **A new receipt** is requested on the first four relays that the recipient reads from. A wallet may not be allowed to write to any of them, so one of the usual relays is added if it isn't among them.
- **The list of Zaps** is read from the same four and from the usual relays, `relay.damus.io`, `nos.lol` and `relay.ditto.pub`. What the usual ones have is shown without waiting for the relay list.
- **The usual relays alone** are used if the recipient has no relay list, if it names no public relay to read from, or if none of those answers within 3 seconds.
- **The recipient** is whoever gets the money: `to`, or else the account, the author of the post or the receiver it names, or the relay's contact.
- **Profiles and the relay list itself** are looked up on fixed relays: `directory.yabu.me`, `purplepag.es`, `indexer.coracle.social`, `user.kindpag.es` and `profiles.nostr1.com`. The relays in `relays`, in the target's identifier and in the `zap` tag of a post are asked as well, if there are any. When `<any-zap>` has `relays` set, it asks those first for profiles and only falls back to the fixed profile relays if something is missing.
- **Caching and idle connections:** The browser keeps fetched Zap lists (fresh for 5 minutes, shown stale for up to 24 hours while refreshing), profiles, relay lists, referenced posts and Lightning address metadata (6 hours) in `localStorage`, and shares loaded lists between `<any-zap>` and the dialog. Lists are saved page by page, together with the Zaps that the page showed, so that those can be shown again at once, and profiles are saved as they arrive. Once a page of Zaps is full and one relay has sent all it has, the others get 2 more seconds before the list goes on without waiting for them. A relay that didn't answer is asked again on the next visit, and doesn't make a saved list count as fresh. Unused relay WebSocket connections are closed after 5 seconds.

### What visitors' browsers connect to

The relays above, the relays that the people shown write to (for the recipient's profile, or senders missing from the profile relays), a zapped relay's own address for who runs it, the recipient's Lightning address server, and the servers that host the pictures of the people shown. The list of Zaps also checks their [NIP-05](https://github.com/nostr-protocol/nips/blob/master/05.md) names at the domain in each name. An `<any-zap>` that shows Zaps does this when it comes into view (unless a fresh browser cache covers it), everything else when it is pressed. A visitor who logs in also connects to where the script came from, and to nosskey.app or the relays of their signer app.

### Links from the setup page

A shared link holds its settings after the `#`, so they aren't sent to the server that hosts the page. Anyone can make such a link. It can name a target, a recipient, relays and a color, but no words: the names on the page come from the target and from the recipient's profile. If the link chose a recipient who isn't known to be the owner of the target, the page says so before the form opens.

## Development

Needs Node.js 22.18 or later.

```sh
npm install
npm run dev        # setup page on http://localhost:5190/
npm test           # unit tests
npx playwright install chromium
npm run test:e2e   # in a browser, with relays and a wallet inside the test
```

`npm run build` also writes `assets/site.js`, the script of the setup page, and `assets/login.js`, the same file as `dist/login.js`. GitHub Pages serves them from the repository, so commit them when they change. A test checks that.

To raise the version, run `npm run bump:patch`, `bump:minor` or `bump:major` with nothing uncommitted. It stops if the current version isn't on npm yet, and otherwise asks before it goes on. Then it runs the type check and the unit tests, writes the new version to `package.json` and `package-lock.json`, and makes a commit and a tag such as `v1.2.3`. It doesn't push or publish: push with `git push`, without the tag.

To publish the version on `main`, run `npm run release`. It switches to `main`, drops changes in `assets`, pulls, installs with `npm ci`, shows what `npm publish --dry-run` would publish, and publishes if you answer `y`. After that it tags the published commit, such as `v1.2.3`, and pushes the tag.

## Credits

anyzap grew out of [nostr-zap-view](https://github.com/Lokuyow/nostr-zap-view) by Lokuyow (MIT). How web pages are named follows [nostr-components](https://github.com/saiy2k/nostr-components) by saiy2k (MIT). [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt) has the licenses of these and of the libraries inside.
