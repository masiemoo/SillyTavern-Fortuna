# Fortuna 0.1.5 — SillyTavern dice companion

A local browser-side extension; no GitHub account, npm packages, server plugins, network calls, or edits to SillyTavern core files. It does not modify Sola, Ember Manuscript, characters, lorebooks, or send messages. It starts closed and uses the default Ember Manuscript/free roll selection on each full page load; choose visual theme and game mode manually. Export/import settings manually if desired.

## Persona sheets

Select the persona in SillyTavern, open Fortuna, and expand **Persona sheet**. Use **Read stats from current persona**, or paste your sheet, then preview the modifiers and choose **Save to this persona**. Use signed skill lines such as `Investigation: +4` and attribute lines such as `Intelligence (INT): 18 (+4)`. Prose and untrained skills without numeric modifiers are omitted. Update the saved copy by repeating the import.

Choose **Guesser inspection** or **Skill check**, pick one skill or base attribute, set the DC, and roll. Advantage keeps the higher of two d20s, disadvantage keeps the lower. The result is private until inserted into the draft. Each linked sheet follows its SillyTavern persona across chats on that installation. Other personas retain their normal controls until you link a sheet. Use **Unlink sheet** to remove the selected persona's saved modifiers.

## Termux installation

1. Download Fortuna_v0.1.5.zip to your Android Downloads folder. Stop the SillyTavern server with Ctrl+C in its Termux session.
2. If Termux cannot access Downloads yet, run `termux-setup-storage` and approve Android's storage prompt. Run `pkg install unzip` if unzip is missing.
3. Assuming your ST checkout is `~/SillyTavern` and your user handle is `default-user`, run:

```sh
cd ~/SillyTavern
mkdir -p data/default-user/extensions
unzip -n ~/storage/downloads/Fortuna_v0.1.5.zip -d data/default-user/extensions
ls data/default-user/extensions/Fortuna/manifest.json
```

If you use a different install path or user handle, change those paths accordingly. `unzip -n` will not overwrite an existing installation; for a later release, back up the old Fortuna folder first. The ZIP has one top-level folder named Fortuna. The manifest must be directly inside it, not inside an extra nested folder.

4. Start ST normally (for many installations `bash start.sh` from the ST folder). Reload the browser. A small sun button opens Fortuna at the far right on desktop or above the composer on phones. The composer wand menu also opens Fortuna in a dialog. Visual theme is under Options & presets. Open it manually. If not, check the extension manager and browser console for errors. No other extensions are required. You can disable the older BG3 roller and Sola's D20 Roleplay System independently; Fortuna doesn't need either. Story Catalyst can stay enabled.

## Using Fortuna

- **Visual theme** and **Game mode** are independent. Six themes: Ember Manuscript, Midnight Railway, The Love Club, Neo-Rapture, Blood Moon, Minimal.
- **Free roll:** D4, D6, D8, D10, D12, D20, D40, D100; 1–10 dice and optional signed modifier (applied once to the sum).
- **Fate:** D20, five tiers for external circumstances only. **Oracle:** D6 yes/no shades. **Skill check:** optional D20 + modifier versus a DC; player determines how to use the result.
- **Railway:** Mystery (D40 route + D6 carriage), Roulette (route + carriage + encounter), new carriage, new encounter, transfer. Route IDs match the established 40 public lines. Transfer proposes a route; it doesn't guarantee access. Unlisted routes are not part of D40. No automatic lorebook editing or triggering; the draft includes exact route names to help ordinary keyword activation. The card/model still decides the fictional details, and the player authors their character.
- **Custom table:** enter one equally likely outcome per nonempty line (up to 200). No script execution or weighted tables in this version.
- Click the die or Cast the dice. Browser cryptographic randomness selects results with rejection sampling. The SVG has a CSS tumble animation; it is not a physics-simulated 3D die. Multiple results share a single decorative die display, with exact numbers in the result block.
- Rolls stay local/private until you explicitly click **Insert result into draft**. It appends OOC text, retains existing prose, and does not send. Review/edit before sending. A new roll replaces the last private result. No chat history, automatic checks, or automatic card/theme loading.
- Options: animation off/quick/normal/dramatic; reduced-motion preference respected; manually export/import a JSON preset containing both theme selection and gameplay settings. Import only accepts Fortuna preset format v1; separate theme files and a full theme editor are future features.

## Uninstall / rollback

Disable Fortuna in ST's extension manager if available. Or stop ST, rename the `Fortuna` folder to a backup **outside** the extensions folder, and restart/reload. It does not change your original settings or chats. For example, from the ST root: `mv data/default-user/extensions/Fortuna ~/Fortuna-backup` (pick a different backup name if this exists).

## Test status

JavaScript syntax checked, CSS parsed, and browser smoke tests on a simulated ST composer passed: all six themes/modes, roulette fields, append preserving draft, desktop/mobile panel bounds, and closing without browser errors. No live SillyTavern or Termux install tested. Positioning, CSS specificity and composer event compatibility may vary with your ST version/theme; send screenshots if needed. Actual 3D physics, sounds, custom artwork, AI hooks, separate visual theme import/export and weighted tables are not included in 0.1.
