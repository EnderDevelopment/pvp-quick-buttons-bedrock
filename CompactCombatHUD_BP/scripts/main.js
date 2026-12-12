import { world, system, ItemStack, EquipmentSlot } from "@minecraft/server";

const CONTROL_SLOTS = 7;
const controlItems = [
  { id: "minecraft:compass", label: "Shield", target: "minecraft:shield" },
  { id: "minecraft:recovery_compass", label: "Totem", target: "minecraft:totem_of_undying" },
  { id: "minecraft:clock", label: "Heal", target: "minecraft:potion" },
  { id: "minecraft:spyglass", label: "Gapple", target: "minecraft:golden_apple" },
  { id: "minecraft:feather", label: "Combat", target: null },
  { id: "minecraft:rabbit_foot", label: "Sprint", target: null },
  { id: "minecraft:paper", label: "Focus", target: null }
];

const states = new Map();
const hostilePrefixes = ["minecraft:zombie", "minecraft:skeleton", "minecraft:creeper", "minecraft:spider", "minecraft:enderman", "minecraft:witch", "minecraft:slime", "minecraft:magma_cube", "minecraft:phantom", "minecraft:pillager", "minecraft:vindicator", "minecraft:ravager", "minecraft:blaze", "minecraft:ghast", "minecraft:wither_skeleton", "minecraft:hoglin", "minecraft:piglin", "minecraft:warden"];

function getState(player) {
  let state = states.get(player.id);
  if (!state) {
    state = { lastSlot: -1, sprint: false, focus: false, combat: false, notice: "Ready" };
    states.set(player.id, state);
  }
  return state;
}

function getInventory(player) {
  return player.getComponent("minecraft:inventory")?.container;
}

function makeControl(item) {
  const stack = new ItemStack(item.id, 1);
  stack.nameTag = `HUD: ${item.label}`;
  return stack;
}

function prepareControls(player) {
  const inventory = getInventory(player);
  if (!inventory) return;
  for (let index = 0; index < CONTROL_SLOTS; index++) {
    const current = inventory.getItem(index);
    if (!current || current.nameTag?.startsWith("HUD: ")) {
      inventory.setItem(index, makeControl(controlItems[index]));
    }
  }
}

function findItem(inventory, typeId, excludedSlot) {
  for (let index = CONTROL_SLOTS; index < inventory.size; index++) {
    const stack = inventory.getItem(index);
    if (stack?.typeId === typeId && stack.amount > 0) return index;
  }
  for (let index = 0; index < CONTROL_SLOTS; index++) {
    if (index === excludedSlot) continue;
    const stack = inventory.getItem(index);
    if (stack?.typeId === typeId && !stack.nameTag?.startsWith("HUD: ")) return index;
  }
  return -1;
}

function swapOffhand(player, control, selectedSlot) {
  const inventory = getInventory(player);
  const equippable = player.getComponent("minecraft:equippable");
  if (!inventory || !equippable) return "Unavailable";
  const sourceSlot = findItem(inventory, control.target, selectedSlot);
  if (sourceSlot < 0) return `No ${control.label.toLowerCase()} found`;
  const replacement = inventory.getItem(sourceSlot);
  const previous = equippable.getEquipment(EquipmentSlot.Offhand);
  equippable.setEquipment(EquipmentSlot.Offhand, replacement);
  inventory.setItem(sourceSlot, previous ?? undefined);
  inventory.setItem(selectedSlot, makeControl(control));
  return `${control.label} equipped`;
}

function isHostile(entity) {
  return hostilePrefixes.some((prefix) => entity.typeId === prefix || entity.typeId.startsWith(`${prefix}_`));
}

function countNearbyHostiles(player) {
  return player.dimension.getEntities({ location: player.location, maxDistance: 12 }).filter((entity) => entity.id !== player.id && isHostile(entity)).length;
}

function showHud(player) {
  const state = getState(player);
  if (state.focus) {
    player.onScreenDisplay.setActionBar(`§bHUD §7| §f${state.sprint ? "SPR" : "WALK"} §7| §f${state.combat ? "COMBAT" : "READY"}`);
    return;
  }
  const nearby = state.combat ? countNearbyHostiles(player) : 0;
  const combatText = state.combat ? ` §7| §cThreats ${nearby}` : "";
  player.onScreenDisplay.setActionBar(`§bHUD §7| §f${state.notice} §7| §f${state.sprint ? "SPRINT ON" : "SPRINT OFF"}${combatText}`);
}

function activate(player, selectedSlot) {
  const state = getState(player);
  const control = controlItems[selectedSlot];
  if (!control) return;
  if (selectedSlot < 4) {
    state.notice = swapOffhand(player, control, selectedSlot);
  } else if (selectedSlot === 4) {
    state.combat = !state.combat;
    state.notice = state.combat ? "Combat utility on" : "Combat utility off";
  } else if (selectedSlot === 5) {
    state.sprint = !state.sprint;
    state.notice = state.sprint ? "Sprint enabled" : "Sprint disabled";
  } else if (selectedSlot === 6) {
    state.focus = !state.focus;
    state.notice = state.focus ? "Focus mode on" : "Focus mode off";
  }
  showHud(player);
}

world.afterEvents.playerSpawn.subscribe((event) => {
  const player = event.player;
  system.run(() => {
    prepareControls(player);
    const state = getState(player);
    state.lastSlot = player.selectedSlotIndex;
    state.notice = "Ready";
    showHud(player);
  });
});

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    try {
      const state = getState(player);
      const selectedSlot = player.selectedSlotIndex;
      if (selectedSlot !== state.lastSlot) {
        state.lastSlot = selectedSlot;
        if (selectedSlot < CONTROL_SLOTS) activate(player, selectedSlot);
      }
      if (state.sprint && player.isOnGround) player.isSprinting = true;
      showHud(player);
    } catch {
      states.delete(player.id);
    }
  }
}, 5);

world.afterEvents.playerLeave.subscribe((event) => {
  states.delete(event.playerId);
});
