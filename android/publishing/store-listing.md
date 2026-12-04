# Google Play listing

Store listing template for Boom Buds. Fill in the contact fields for your release.

| Field | Value |
| --- | --- |
| App name | Boom Buds |
| Default language | English (United States) |
| App or game | Game, category Arcade |
| Free or paid | Free (no ads, no purchases) |
| Form factor | Android TV (opt in under Setup > Advanced settings > Form factors) |
| Package | `com.github.boombuds` |
| Privacy policy | The deployed privacy policy for this edition |
| Website | Your project website |
| Contact email | Your support address |

## Short description (80 characters at most)

Big-screen bomb-dropping party game with GenTV desktop shortcuts.

## Full description

Up to ten bombers. One arena. The last one standing wins.

Boom Buds brings the bomb-dropping party classic of 1997 to Android TV and Google TV. Open Local Game or Network Game straight from the GenTV desktop, or play from your TV's regular app launcher. Drop bombs, clear bricks, grab power-ups and corner your friends in chain reactions across eleven arenas.

PLAY ON THE COUCH
The whole couch plays on one TV: hold a button of your gamepad to join, and hold one again to share that gamepad with a friend, a half each. Bluetooth gamepads (Xbox, PlayStation, Switch Pro and others), the TV remote and keyboards all work, and the game remembers who plays with which. Fill the arena with computer players: the original 1997 computer player, or five skill levels from Rookie to Master.

PLAY WITH FRIENDS ANYWHERE
Network games need no account and no setup: games on your home network show up by themselves, and friends elsewhere join with a six-character room code, from their TV or from a web browser on a computer or phone. Chat in the lobby, agree on the rules, and play at full speed.

EVERY RULE OF THE ORIGINAL
Kick, punch and grab bombs, trigger and jelly bombs, diseases, the walls closing in at the end of a round, teams, schemes and the Gold Bud roulette.

MADE FOR THE TV
Sharp pixels at 4K, quick sound effects, menus you drive with the remote or a gamepad, and every controller drawn with its buttons marked, so nobody has to guess what LB means. No accounts, no ads, no in-app purchases.

Boom Buds is a fan project, not affiliated with Hudson Soft, Konami or Interplay. It is made for people who own a copy of the original game, so that they can keep playing it on today's computers, phones and TVs.

## Release notes

`app/src/main/play/release-notes/en-US/default.txt` (Gradle Play Publisher sends it with each release).

## Graphics

| Play Console field | File | Size |
| --- | --- | --- |
| App icon | `store-assets/icon-512.png` | 512 x 512 |
| Feature graphic | `store-assets/feature-graphic-1024x500.png` | 1024 x 500 |
| Android TV banner | `store-assets/tv-banner-1280x720.png` | 1280 x 720 |
| Android TV screenshots | `screenshots/1-home.png` ... `4-round.png` | 1920 x 1080 |

The icon, banner and feature graphic come from the website's main screen art
(`node android/tools/generate-store-graphics.ts http://localhost:8080/` with a production build served); the
launcher banner `app/src/main/res/drawable-xhdpi/tv_banner.png` (320 x 180) is made with them. The screenshots
are the app on the 4K Google TV emulator (`android/tests/emulator-screenshots.cjs`: the main screen, a lobby with
two players sharing a gamepad, two rounds), sent with `7-update-play-listing.bat -Screenshots` (18 October 2026).

If Console asks whether the graphics were made with AI: the home screen art was.
