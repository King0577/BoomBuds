# Data safety and app content

Technical notes for this edition. Check the actual build and service configuration when completing Play Console declarations.

## What the app does with data

| | |
| --- | --- |
| Accounts | none |
| Ads, analytics, crash reporting, purchases | none (no SDKs at all: Java and a WebView) |
| Permissions | `INTERNET` only (network games) |
| Stored on the device | settings, controls, last line-ups, player name, arena lists, schemes (WebView storage); no Android backup (`allowBackup=false`, `data_extraction_rules.xml`) |
| Local games | nothing leaves the device |
| Network games: handshake | public MQTT brokers (EMQX, HiveMQ, Mosquitto) receive signaling over TLS. With Web Crypto available, the room handshake uses a key derived from the room code |
| Network games: finding games on the same network | hosts announce the player name, room code, player count and arena. The broker can read these fields |
| Network games: relays | when TURN is configured, the app requests relay credentials and checks the service. Relay and credential providers can see connection information such as IP addresses. WebRTC traffic carried by TURN is encrypted |
| Network games: playing | player names, looks, chat messages and moves go peer to peer (WebRTC, encrypted) to the other players only; public STUN servers (Cloudflare, Google) tell a device its public address |

## Data safety form

- Review the broker, STUN and TURN flows above against the Play Console definitions for the build being submitted.
- **Account creation:** none.

## Other declarations

| Declaration | Answer |
| --- | --- |
| Privacy policy | The deployed privacy policy for this edition |
| Ads | No |
| Advertising ID | No |
| App access | All functionality available without special access |
| Content rating (IARC) | This edition includes cartoon explosions, flatulence sounds and unmoderated room chat. Use the rating issued for the build being submitted |
| Target audience | 13–15, 16–17, 18+ (the chat with other players makes the app unsuitable for a younger audience) |
| News, government, financial, health | No |
| Countries | all |
