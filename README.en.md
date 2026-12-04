<p align="center">
  <img src="public/icons/icon-192.png" width="128" height="128" alt="Boom Buds">
</p>

<h1 align="center">Boom Buds</h1>

<p align="center">
  <b>A big-screen bomb-dropping party game for Android TV and Google TV, with GenTV desktop integration.</b><br>
  Up to ten players can share a TV, play over a LAN or join remotely with a room code.
</p>

<p align="center">
  <a href="#play-on-a-tv">TV installation</a>
  &nbsp;·&nbsp;
  <a href="#enable-the-gentv-extension">GenTV shortcuts</a>
  &nbsp;·&nbsp;
  <a href="README.md">简体中文</a>
  &nbsp;·&nbsp;
  <a href="#ways-to-play">Ways to play</a>
  &nbsp;·&nbsp;
  <a href="#how-to-play">How to play</a>
  &nbsp;·&nbsp;
  <a href="docs/ROADMAP.md">Roadmap</a>
</p>

![Boom Buds Local Game and Network Game cards on the GenTV desktop](docs/screenshots/gentv-desktop.jpg)

---

This edition adapts the Boom Buds fan remake of **Atomic Bomberman** (Interplay / Hudson Soft, 1997) for
Android TV and Google TV. It adds GenTV launcher shortcuts and improves TV remote navigation. The game also
runs in browsers with WebGL2 and supports gamepads, touch controls, network matches and computer players.

This repository and the v0.0.1 APK are currently for private testing. Public distribution is pending a
review of the upstream code and game asset permissions. See the [Disclaimer](#disclaimer).

## Features

- **English and Simplified Chinese.** The game uses English when the browser or TV system prefers English and Simplified Chinese otherwise. Change the game language under Options → Language.

- **Up to 10 players** in a match, any mix of people and computer players.
- **The whole couch on one device.** Up to four players on one keyboard (four layouts ready to use, or record
  your own), two on each USB or Bluetooth gamepad (one on each half), the mouse, or on-screen touch controls (two
  players per phone or tablet). Players join by pressing their bomb key or holding a gamepad button.
- **Local and remote network play.** Discover rooms on the same network or share a six-character room code
  or invitation link with friends elsewhere. Devices use WebRTC with rollback. Networks that block direct
  connections may require a configured TURN relay. Players can chat in the lobby and request rule changes.
- **The original 1997 computer player**, rebuilt to play as it did (the default), and Boom Buds' own
  computer players with **five skill levels**, from *Rookie* to *Master*. The best ones dodge chain reactions,
  kick and punch bombs at you, and set traps.
- **Classic rules and arenas.** Play 11 arenas with conveyors, arrows, warps and trampolines. The game includes kicking, punching
  and grabbing bombs, trigger and jelly bombs, diseases, closing walls, schemes,
  teams and the Gold Bud roulette. The hidden campaign and level editor are there too.
- **1997 mode** brings back the original menus pixel for pixel, its hidden mouse, its waits between
  rounds and the Hockey Rink's slippery ice (fast-forward stays), for one visit. Use *1997 mode* on the main screen or add `?1997`
  in the address (handy to share). Options can keep any of those habits for good.

## Ways to play

| | Where | How to start | Controls |
|---|---|---|---|
| 💻 | **Computer**<br>Windows, macOS, Linux, ChromeOS | [Run locally](#run-it-on-your-computer) or open a deployed site | Keyboard (up to four players), mouse, USB or Bluetooth gamepads (two players each) |
| 📱 | **Phone or tablet**<br>Android, iPhone, iPad | Open the same address and hold the device sideways. *Add to Home screen* gives it an icon and the full screen | Touch (two players per device), Bluetooth gamepads or keyboard |
| 📺 | **TV**<br>Android TV, Google TV | [Install the APK](#play-on-a-tv) | TV remote, Bluetooth gamepads (two players each), keyboard, mouse |
| 🏠 | **Your own computer, offline**<br>LAN parties | [`Launch.bat` or `npm start`](#run-it-on-your-computer): the phones, tablets and computers of your network play from it, even without internet | All of the above |

All of them play together: a network game can bring a TV, two laptops and a phone into the same match. The
website updates itself: a game left open offers the new version in its main menu.

## Play on a TV

Testers with repository access can sideload the v0.0.1 Android TV APK from **Releases** or build a test APK from source.
A TV remote, Bluetooth gamepads, and a USB or Bluetooth keyboard and mouse are supported. [Android TV build guide](android/README.en.md)

### Enable the GenTV extension

1. On GenTV, open **Desktop Content → Gen Extensions → My Extensions → Boom Buds** and allow the extension to appear on the desktop.
2. Place Boom Buds in the first desktop row. Focus its app tile and press **Up** to reach the cards.
3. Choose **Local Game** for same-screen play or **Network Game** to create or join a room. Press **OK** on the app tile itself to open the main menu.

The cards use GenTV's GHCP 1 protocol and show illustrated shortcuts with localized descriptions. [GenTV project](https://github.com/Elaine-Lynn/GenTV)

| On the TV | Move | Bomb | Special | Pause |
|---|---|---|---|---|
| Gamepad | stick or d-pad | A | B | Start |
| Gamepad shared by two: left side | left stick or d-pad | LB | LT | Select |
| Gamepad shared by two: right side | right stick | A or RB | B or RT | Start |
| TV remote | arrows | OK | hold OK (when it has a use) | Back |
| Keyboard | arrows, or E S D F | <kbd>.</kbd> or <kbd>A</kbd> | <kbd>,</kbd> or <kbd>Q</kbd> | Esc |

Players join in **Local Game** by holding any button of their gamepad (or OK on the remote) for a moment; a
short press just works the menus. A gamepad always joins whole; holding a button on it again shares it between
two players — whoever had it keeps the left half, the newcomer takes the right half. The line-up is remembered:
a player whose gamepad is off disappears from it and comes back with the gamepad. Not sure which button LB or LT
is? The controls button on a player's card (and the **Controls** menu) draws the controller with the buttons that
player uses marked. In the menus, the arrows always go to the nearest control; OK (A) goes into a player's card
or starts changing a setting, then ← → change it and OK is done; Back (B) comes out. During a round Back pauses;
between rounds it asks whether to leave the match. Back on the main screen leaves the app. Developers can build and install it themselves: [android/README.md](android/README.md).

## Run it on your computer

### Windows

1. Install [Node.js](https://nodejs.org) 22.18 or newer (the LTS version is fine).
2. Download this repository from the **Code** menu on GitHub or clone it with Git.
3. Double-click **`Launch.bat`**.

The first launch installs what the game needs and builds it, which takes a minute or two. Later launches start in
seconds. Your browser opens on `http://localhost:8080`; keep the window open while you play and close it to stop.

### macOS, Linux, or any terminal

```sh
npm install
npm start
```

### Play with other devices on your network

The launcher also prints your computer's address on the network, for example `http://192.168.1.20:8080`.
Phones, tablets and other computers can open it to play, and their network games meet through your computer, so
a LAN party works even without internet.

| Command | What it does |
|---|---|
| `Launch.bat` or `npm start` | Builds when something changed, serves the game on port 8080, opens the browser |
| `Launch.bat dev` or `npm start -- --dev` | Development server with live reload, on port 5173 |
| `npm start -- --port 9000` | Uses another port |
| `npm start -- --no-open` | Does not open a browser |
| `npm start -- --rebuild` | Builds again even if nothing changed |

## How to play

Blow up the bricks, grab power-ups, and be the last bud standing. Each round you win scores a point; the first
player to reach the number of wins set for the match takes it.

| Controls | Move | Bomb | Special |
|---|---|---|---|
| Keyboard, left side | <kbd>E</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> | <kbd>A</kbd> | <kbd>Q</kbd> |
| Keyboard, right side | arrow keys | <kbd>.</kbd> | <kbd>,</kbd> |
| Keyboard, middle | <kbd>I</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> | <kbd>;</kbd> | <kbd>P</kbd> |
| Numpad | <kbd>8</kbd> <kbd>4</kbd> <kbd>5</kbd> <kbd>6</kbd> | <kbd>0</kbd> | <kbd>Enter</kbd> |
| Gamepad | stick or d-pad | A | B (Start pauses) |
| Gamepad, left half (two players on one) | left stick or d-pad | LB | LT |
| Gamepad, right half | right stick | A or RB | B or RT |
| Mouse | point where to walk | left button | right button |
| Touch screen | on-screen stick | A | B |

Some keyboards cannot tell many keys held at once apart: four players on one keyboard depends on the keyboard.
Gamepads have no such limit.

**Special** stops a bomb you kicked, punches the bomb in front of you (with the boxing glove) and sets off
trigger bombs. **Esc** pauses a round, in a network game for everybody: anyone can resume, and a 3, 2, 1
countdown starts everybody at once.

- To join a local game, press your bomb key, or hold any button of your gamepad (OK on a TV remote) for a
  moment: a short press only works the menus. A gamepad joins whole; hold a button on it again and two players
  share it, the first on its left half and the newcomer on its right half (when one of them leaves, the other
  gets the whole gamepad back). The line-up is remembered: players whose device is missing are hidden and come
  back with it.
- Not sure what LB and LT are? The controls button on a player's card opens the list of controls with a drawing
  of the controller, its move, bomb and special buttons marked; **Controls** draws every gamepad, remote, mouse
  and touch layout the same way.
- In the menus, the arrow keys (or a d-pad or stick) always go to the nearest control. Enter (gamepad A) goes into
  a player's card, to its colour, team, controls and ✕, or starts changing a setting: ← → then change it and
  Enter is done. Esc (gamepad B) comes back out.
- Click your bomber to pick its colour. In team games the cards are white or red; ⇄ on a card moves that player
  to the other team, and the list shows how many play for each side.
- Above the arena, each player's name shows with a trophy (rounds won) and a skull (kills); team games show
  the team scores first. Playing alone on your device, your bomber glows under a "YOU" arrow at the start of
  each round.
- The arena can be one arena, a random one, a random *special* one (arrows, warp holes, conveyor belts,
  trampolines, bricks that grow back), or a random one of your own pick: tick the arenas, and give the list a
  name to keep it.
- Once every person is out, the round fast-forwards while the computer players finish it: ← → (or a gamepad's
  d-pad) set the speed (1× to 8×), ↑ or ↓ pauses (in network games the host decides). The end always plays at
  normal speed.
- Keyboard controls are physical key positions, so they work on AZERTY, QWERTZ and other layouts. Change them or
  record new ones in **Controls**. In 1997 mode they are KEY 0 (right), KEY 1 (left), KEY 2, KEY 3 and so on, the
  original's player setup also offers each half of a gamepad (JOY 0 L, JOY 0 R), and the line-up set in either
  menus is the one the other shows.
- Make your own arenas with the **Scheme editor** (Options → Extras); **My schemes** plays, exports and imports
  them.
- **How to Play** in the game lists every power-up.
- **Options → Display → Frame rate and input delay** shows how many frames a second this machine draws and how
  long a press takes to reach a drawn frame — handy to compare a TV with a computer (`?diag` does the same in a
  browser). What a screen adds after that is its own: a television's game mode is what cuts it.

### Network games

- **On the same network:** one player picks *Network Game → Create a game*. The game appears under *Games on
  your network* on the other devices; they click *Join*.
- **Anywhere else:** share the room code, or the link from *Copy link*. Friends enter the code under *Join with
  a code*.

Every device brings its own players (keyboards, gamepads, touch). The host adds computer players, picks the
arena and the rules, and starts the match.

<details>
<summary><b>How does network play connect?</b></summary>
<br>

Devices meet through public MQTT brokers or a local server. When Web Crypto is available with a public
broker, the handshake uses a key derived from the room code. The browsers then connect over WebRTC
data channels: inputs travel unordered and unacknowledged, with redundancy, and every device runs the same
deterministic simulation with rollback. Games on your network are found
through the public address your router shares, which each browser learns from a public STUN server.

Some networks block direct connections between browsers: a phone on 4G behind its carrier's shared address,
guest Wi-Fi, some home routers, company and school networks. There the game goes through a TURN relay. Set the
repository variable `TURN_API` to an endpoint that issues short-lived relay credentials. The Pages workflow passes
the URL to the build as `VITE_TURN_API`. Other builds, including the TV app, can set `VITE_TURN_API` directly.
The URL is visible to players, so keep any private provider API key on the server that serves this endpoint.
The game asks it for the relays when Network Game opens (local games ask nothing), keeps the answer
for 30 minutes, and connects with the STUN servers alone when it gets no answer within 2.5 s (the next connection
asks again). It also asks the relay for one address: when that fails (the service is down or out of reach, or its
monthly allowance is used up), a small note on the Network Game screen says so, and devices that can connect
directly still play. The screen checks again every minute while it stays open, so the note goes away by itself
once the relay is back. For local relay testing, the build also accepts `VITE_TURN_URLS`, `VITE_TURN_USERNAME` and
`VITE_TURN_CREDENTIAL`. These values are readable from the build. To check that the relay carries a game, open
the game with `?nodirect` on both devices so they connect only through relays.

</details>

## Development

You need Node.js 22.18 or newer; the tools run TypeScript directly.

```sh
npm install
npm run dev         # http://localhost:5173 with live reload
npm run typecheck
npm test            # unit tests: simulation, level features, rollback netcode, rooms, computer players
npm run e2e         # browser tests (Playwright with Chrome): menus, local and network matches, original menus
npm run build       # production build in dist/
```

<details>
<summary><b>More tools and URL parameters</b></summary>
<br>

| Command | What it does |
|---|---|
| `node tools/dev/perf.ts "<url>?bench=10&level=10&ai=5" 20` | Frame rate and CPU use with ten computer players |
| `node tools/dev/net2.ts <url> [out] [seconds] [--code]` | Two browsers play a network game; their simulations are compared |
| `node tools/dev/netlag.ts <url> 20 0,0,0 50,10,1 100,20,2` | Two browsers play over simulated slow networks (delay and jitter in ms, loss in %): game speed, rollbacks, corrections |
| `node tools/dev/mobile.ts <url> [out] [device] [--two]` | The game on an emulated phone |
| `node tools/ai-arena.ts --quick` | Tournaments between computer players |
| `node tools/ai-bench.ts --level 5 --repeat 3` | CPU cost of the computer players per simulation tick |
| `E2E_URL=http://localhost:8080/ npm run e2e` | The browser tests against a production build (`npm start`) |

URL parameters: `?diag` shows the frame rate and the delay from a press to a drawn frame, `?fps` the frame rate alone; `?bench=N&level=L&ai=S` runs endless demo rounds with N computer
players; `?join=CODE` joins a network game; `?relay=local` or `?relay=public` chooses where network games meet;
`?netsim=50,10,1` delays this browser's network messages (50 ms, plus up to 10 ms at random) and loses 1 % of its
input packets; `?nodirect` connects to other devices only through a TURN relay (or `window.boombudsNoDirect = true`
before connecting); `?1997` starts in 1997 mode.

</details>

### Game data

The pictures, sprites, sounds, music and level files in `public/data` are converted from an installed copy of the
original game. To convert them again (the audio needs `ffmpeg`):

```sh
npm run assets -- --src "C:/Games/BOMBERMAN"
```

### Releases

Set the publishing source to **GitHub Actions** under **Settings → Pages**, then run the workflow from **Actions**
to check, build and deploy the game to this repository's Pages site. Set the optional repository variable
`PUBLISHER_NAME` to show the publisher in the game. [GitHub Pages workflow](.github/workflows/pages.yml)

Every file the game loads has a content hash in its name or URL, and a
running game compares its build with the `version.json` of the site. Players get a new release the next time
they open the game, or from the main menu if it is already open.

### Project layout

| Path | Contents |
|---|---|
| [`src/engine`](src/engine) | WebGL2 8-bit renderer, asset loading, input, audio, touch controls |
| [`src/game/sim`](src/game/sim) | Deterministic simulation of a round: players, bombs, flames, power-ups, level features |
| [`src/game/ai`](src/game/ai) | Computer players (five skill levels) |
| [`src/menu`](src/menu) | The modern menus (Preact): local and network setup, lobby, controls, options, pause menu |
| [`src/net`](src/net) | Relays, rooms, network discovery, WebRTC mesh, rollback netcode |
| [`src/screens`](src/screens), [`src/ui`](src/ui) | The original screens, menus and dialogs |
| [`src/app`](src/app) | Program flow, settings, control sets, updates |
| [`server`](server) | Local server for `npm start` and LAN parties, with its relay |
| [`tools`](tools) | Launcher, build plugins, asset conversion, artwork sources, test and benchmark tools |
| [`android`](android) | The Android TV app: WebView host, TV controllers, native sound effects, build and Play publishing scripts |
| [`docs`](docs) | Differences from the original, verification, roadmap |

## Documentation

- [Differences from the original](docs/DIFFERENCES.md): every deliberate change, and the original bugs that
  were fixed
- [Verification](docs/VERIFICATION.md): how Boom Buds was checked against the original (pixels, timing, network
  play, computer players, performance)
- [Roadmap](docs/ROADMAP.md): ideas for what comes next

## Credits

This edition adds Simplified Chinese and GenTV desktop shortcuts and improves TV remote navigation.
The original project credits Erwin Mayer as producer and director and Claude Opus (Anthropic) as lead programmer. [Original Boom Buds project](https://github.com/boom-buds/boom-buds)

The menu font is [Lilita One](https://fonts.google.com/specimen/Lilita+One) by Juan Montoreano, under the
[SIL Open Font License](src/menu/fonts/LICENSE.txt).

## Disclaimer

This independently maintained fan edition is based on the Boom Buds remake. It has no affiliation with
Hudson Soft, Konami, Interplay or GenTV. Third-party names and marks identify sources or compatibility.

Atomic Bomberman and the images, sounds, music and level data extracted from it belong to their respective
rights holders. Both the repository history and the v0.0.1 APK contain those assets. The upstream repository
does not specify an open-source license for the project code. Any public distribution is subject to the
permissions that apply to the upstream source code and the game assets.

The test build is provided as is. Compatibility and network availability may vary by device, system version
and network. For questions about attribution or the use of assets, contact the maintainer through this repository.
