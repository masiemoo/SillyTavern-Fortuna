# Fortuna 0.3.0 • After Hours 3

## Upgrade

1. Back up your existing Fortuna folder outside the extensions directory. Stop SillyTavern. Put the new Fortuna folder in the same parent directory, usually SillyTavern/data/default-user/extensions/. Check that Fortuna/manifest.json is only one level down. Restart and hard-refresh. To revert, stop the server and restore your backup.
2. Import After Hours 3.json as a new character. Accept the embedded SPT - After Hours 3 Lines book and verify the link. Leave the older railway books off for this chat. The updated card contains the new game rules. No custom table or preset import is needed.
3. Select your adult persona and open Fortuna > Game mode > After Hours. Existing saved persona sheets use the same storage. Optional text sheets are provided for new setups only. Open Persona sheet, paste the matching text, preview and save.
4. Pick Full ticket. All routes gives equal weight to the 40 public, 6 local and 6 unlisted destinations individually. You can also draw within any one pool. Invitation-only destinations are requests. Cast the dice and scroll the ticket to see all eight fields. The first number is the first field’s catalogue index within its pool. Rarity shows the actual d100.
5. Reroll one changes just that field. A route carries its own exclusive opening and a rarity carries its secret. Insert adds the ticket to the current draft without sending. Review and send before switching to Next stop. Next stop rolls everything except route and keeps the story in chat. Single-field draws update only one choice. Use Skill check and the announced DC for a challenge. Fortuna draws tickets and dice. The narrator keeps score in the chat.

## Memory and odds

In this browser session Fortuna keeps the last five draws per category, including previews. Routes, carriages, toys, games, encounters and complications avoid those draws when alternatives exist. History follows the active chat and persona when SillyTavern supplies their IDs. A refresh clears it. Changing pools can leave fewer candidates. Rarity may repeat.

Insert a ticket with a passenger to start the guest list, even if you later delete the draft. Up to 12 distinct recent guests are remembered. A passenger draw has a one-in-four chance of requesting a returning guest when possible. Returning passenger forces that choice. A reroll favours a different name when available. Returning faces may repeat. Only chat text supplies their shared history.

Common 50% • standard rules
Uncommon 28% • free hint
Rare 15% • choose between two clues
Epic 6% • secret event and optional retry
Legendary 1% • secret event, custom setting and optional retry

The 10 secret events are separate from the 100 regular encounters and 52 route-specific openings. Stakes and rewards are narrated by the card. Rolls never decide consent.


## Earlier version notes
# Fortuna 0.2.0 • After Hours

## Update from 0.1.5

Stop SillyTavern. Keep a backup of your existing Fortuna directory outside the extensions folder. Extract the included Fortuna folder into the same parent directory, usually SillyTavern/data/default-user/extensions/. Check that Fortuna/manifest.json is directly inside the folder. Keep only one copy enabled. Restart SillyTavern and hard-refresh your browser. To roll back, stop SillyTavern and restore your backup in its original location.

The extension uses the same personaSheets settings. No sheet re-import is required. Save any temporary preset before restarting. The After Hours character card and its embedded book remain separate. You can use the new mode without importing the old custom table.

## Board the train

1. In your After Hours chat open Fortuna and select After Hours under Game mode.
2. Choose Full ticket and a route pool. Midnight Railway rolls 40 public lines, SPT local rolls six commuter routes, Unlisted rolls six special destinations and All routes gives each of the 52 an equal chance. An invitation-only draw is a suggestion for the host.
3. Cast the dice. The five results include a route, carriage, toy, game and encounter. The large die shows the first draw. Use Reroll one to change a single row. A random reroll can repeat.
4. Insert the result into your draft and review before sending. No messages are sent automatically.
5. Next stop keeps the current line in chat and draws the other four fields. A single-field draw sends just that field with instructions to preserve the rest. Choose these after sending the ticket you want to keep. Changing draw type clears the preview.
6. For a scored challenge use Skill check with the announced DC and active persona. Return to After Hours for your next draw. Scores and ongoing scenes are tracked in chat. The toy is optional and the selected game takes priority over the route default.

The regular Midnight Railway mode remains separate. Its service selector now retains the chosen service. Settings use the existing preset format. Full page reloads still start in Free roll.

## Original 0.1.5 reference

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