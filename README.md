# PvP Quick Buttons Bedrock Patch – Minecraft Bedrock Add-On

PvP Quick Buttons Bedrock Patch is a Minecraft Bedrock Edition add-on (behavior pack plus resource pack, packaged as a `.mcaddon`/`.mcpack`) that adds a compact PvP HUD to Bedrock 26.2. It gives touch, controller, and keyboard players quick combat buttons implemented as a dedicated hotbar control strip: fast offhand swaps for shield, totem, healing potion, and golden apple, plus sprint, combat scanner, and HUD focus toggles, all reported through a clean, non-intrusive actionbar display that never blocks the center of the screen.

## Install

1. Make sure your device runs Minecraft Bedrock Edition 1.26.40 or newer (built and tested for version 26.2).
2. Open the `.mcaddon` file. Minecraft imports both the behavior pack (Compact Combat HUD Behavior) and the resource pack (Compact Combat HUD Resources) automatically.
3. Create a new world or edit an existing one.
4. Under the world's Add-Ons settings, activate both the behavior pack and the resource pack.
5. Enable the experimental Beta APIs toggle if your Minecraft version requires it for script packs.
6. Start the world. The control strip is added to the first seven hotbar slots when you spawn.

## Use

Keep the first seven hotbar slots free so the add-on can place its control items. Each control is a renamed vanilla item, so no custom artwork or extra downloads are needed:

1. **Slot 1 – Shield:** swaps a shield from your inventory into your offhand.
2. **Slot 2 – Totem:** swaps a totem of undying into your offhand.
3. **Slot 3 – Heal:** swaps a healing potion into your offhand.
4. **Slot 4 – Gapple:** swaps a golden apple into your offhand.
5. **Slot 5 – Combat:** toggles the combat utility, which counts hostile mobs within 12 blocks in the actionbar.
6. **Slot 6 – Sprint:** toggles automatic sprinting while you are moving on the ground.
7. **Slot 7 – Focus:** toggles focus mode, shrinking the HUD to a minimal status line (SPR / COMBAT) for a cleaner view.

Select a control with the touch hotbar, a controller, or keyboard number keys 1–7. The swap controls are applied once per selection: they move the matching item into the offhand, return the previously equipped item to your inventory, and restore the control item to its slot. The actionbar shows the result of each action (for example "Shield equipped" or "No totem found"), plus sprint state and threat count when combat utility is active.

If your selected slot is beyond the control strip, the add-on stays quiet and your normal gameplay is unaffected. The original control items remain in the hotbar so the layout is easy to learn, and all state resets cleanly per player.

## Notes

Bedrock add-ons cannot directly change client FOV or controller sensitivity through the Script API, so focus mode provides the closest supported alternative by minimizing the HUD. Native custom keybinds and native HUD widgets are likewise not exposed to add-ons, which is why the hotbar/actionbar interface is used: it works identically on touch, controller, and keyboard. If your inventory's first seven slots already contain items you want to keep, move them to another slot before spawning; the add-on only fills empty control slots or slots that already hold HUD control items.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/70b6a1b2-889f-490d-ac26-34e2b6769a05?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=70b6a1b2-889f-490d-ac26-34e2b6769a05
