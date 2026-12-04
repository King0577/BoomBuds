import { t } from '../i18n/index.ts';
// How to play: the goal, the buttons, every power-up (with its sprite), diseases and arena features.

import type { JSX } from 'preact';
import { useMenu } from './ctx.ts';
import { keysSummary } from '../app/controls.ts';

const POWERS: [string, string, string][] = [
  ['bomb', t("Extra Bomb"), t("one more bomb at a time")],
  ['flame', t("Extended Flame"), t("longer explosions")],
  ['goldflame', t("Golden Flame"), t("explosions of maximum length")],
  ['skate', t("Skate"), t("run faster")],
  ['kicker', t("Kick"), t("walk into a bomb to kick it; Special stops it")],
  ['punch', t("Boxing Glove"), t("Special punches the bomb in front of you over walls")],
  ['grab', t("Blue Hand"), t("Bomb on your own bomb picks it up; release to throw")],
  ['spooge', t("Spooge"), t("Bomb twice lays all your bombs in a line")],
  ['trigger', t("Trigger"), t("your bombs wait; Special sets them off")],
  ['jelly', t("Jelly"), t("your bombs bounce off walls")],
  ['disease', t("Disease"), t("catch one disease (pass it on by touching others)")],
  ['disease3', t("Super Bad Disease"), t("three diseases at once")],
  ['random', t("Random"), t("any of the above")],
  ['clog', t("Brake"), t("slower (only from the Gold Bud wheel)")],
];

export function HowTo(): JSX.Element {
  const { g, back, art } = useMenu();
  const sets = g.settings.controls.sets.filter((s) => s.kind === 'keys');
  return (
    <div class="screen">
      <div class="topbar">
        <button class="btn" data-autofocus="" onClick={back}>{t("◀ Back")}</button>
        <h1>{t("How to Play")}</h1>
        <span style={{ width: 'calc(var(--tap) * 2)' }} />
      </div>
      {/* the panels are stops of their own: with nothing to press in them, the arrows would never reach their
          text on a television (src/menu/nav.ts data-scroller) */}
      <div class="body cols-2">
        <div class="panel scroll prose" tabIndex={0} data-scroller="" role="group" aria-label={t("how to play")}>
          <h3>{t("Goal")}</h3>
          <p>{t("Blow up the bricks, grab power-ups and be the last bud standing. Winning a round scores a point; the first to the number of wins set for the match takes it.")}</p>
          <h3>{t("Buttons")}</h3>
          <p>{t("Every player has a direction, a")} <b>{t("Bomb")}</b> {t("button and a")} <b>{t("Special")}</b> {t("button (stops kicked bombs, punches, sets off trigger bombs).")}</p>
          {sets.map((s) => (
            <p class="small">
              <b>{t(s.name)}:</b> {keysSummary(s.keys!)} <span class="muted">{t("(move · bomb special)")}</span>
            </p>
          ))}
          <p class="small"><b>{t("Gamepad:")}</b> {t("stick or d-pad, A bomb, B special. Two players can share one, a half each: on the left side the left stick or d-pad, LB bomb, LT special; on the right side the right stick, A or RB bomb, B or RT special. The Controls menu draws every controller with its buttons marked.")}</p>
          <p class="small"><b>{t("TV remote:")}</b> {t("arrows, OK bomb, hold OK for the special.")} <b>{t("Touch:")}</b> {t("on-screen stick, A bomb, B special.")} <b>{t("Mouse:")}</b> {t("point where to walk, left button bomb, right button special.")}</p>
          <p class="small muted">{t("During a round: Esc (or a gamepad's Start) pauses · F10 ends the round in a draw · Ctrl-Q leaves the match. Between rounds, Esc asks whether to leave the match. When only computer players are left: ← → (or the d-pad) change the speed, ↑ ↓ pause.")}</p>
          <h3>{t("Diseases")}</h3>
          <p class="small">{t("Slow legs, too fast, no bombs, bombs everywhere, short flame, short fuse, reversed controls, swapped places… Touch another bud to pass it on, or wait for it to wear off.")}</p>
          <h3>{t("Arenas")}</h3>
          <p class="small">{t("Arrows turn kicked bombs, conveyor belts carry everyone along, warp holes teleport you, trampolines throw you over the walls. The Hockey Rink's ice is only for show, except with the original's ice (1997 mode, or Options): your bomber then starts, stops and changes direction a quarter of a second after you do. When time runs out, the walls close in.")}</p>
        </div>
        <div class="panel scroll" tabIndex={0} data-scroller="" role="group" aria-label={t("power-ups")}>
          <h2>{t("Power-ups")}</h2>
          <div class="powers">
            {POWERS.map(([id, name, what]) => (
              <div class="power">
                <img src={art.powers[id]} alt="" />
                <div>
                  <b>{name}</b>
                  <div class="small muted">{what}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
