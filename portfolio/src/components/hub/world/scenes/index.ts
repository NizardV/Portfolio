import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { ZoneId } from "../zones";

/** One code-split chunk per place: only the place you stand in (and the ones seen through a doorway) are downloaded. */
export const SCENES: Record<ZoneId, LazyExoticComponent<ComponentType>> = {
  meadow: lazy(() => import("./meadow/Meadow")),
  lobby: lazy(() => import("./lobby/Lobby")),
  bureaux: lazy(() => import("./offices/Offices")),
  bassins: lazy(() => import("./pools/Pools")),
  canaux: lazy(() => import("./canals/Canals")),
  rouge: lazy(() => import("./city/RedCity")),
  commerce: lazy(() => import("./mall/Mall")),
  hotel: lazy(() => import("./hotel/Hotel")),
  jeux: lazy(() => import("./dreamcore/Playroom")),
  collines: lazy(() => import("./dreamcore/HillsScene")),
  lotissement: lazy(() => import("./dreamcore/SuburbScene")),
};

/**
 * Get a place ready before anyone looks at it: its code, and its geometry (built a few ms per frame). Called for the
 * places seen through the doorways of the current one, so a doorway shows its place at once, without a hitch.
 * urgent: someone is about to look through (a doorway a few metres away): build in big slices.
 */
export const PREPARE: Record<ZoneId, (urgent?: boolean) => Promise<unknown>> = {
  meadow: () => Promise.all([import("./meadow/Meadow"), import("../Model").then((m) => m.preloadModels(["houseOpen", "houseYellow", "houseCottage", "treeSwing", "powerPole", "streetLamp", "bathtub"]))]),
  lobby: (urgent) => Promise.all([import("./lobby/Lobby"), import("../lobby").then((m) => m.lobbyBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("lobby"))]),
  bureaux: (urgent) => Promise.all([import("./offices/Offices"), import("../places/offices").then((m) => m.officesBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("offices"))]),
  bassins: (urgent) => Promise.all([import("./pools/Pools"), import("../places/pools").then((m) => m.poolsBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("pools"))]),
  canaux: (urgent) => Promise.all([import("./canals/Canals"), import("../places/canals").then((m) => m.canalsBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("canals"))]),
  rouge: (urgent) => Promise.all([import("./city/RedCity"), import("../places/redcity").then((m) => m.cityBuilt(urgent))]),
  commerce: (urgent) => Promise.all([import("./mall/Mall"), import("../places/mall").then((m) => m.mallBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("mall"))]),
  hotel: (urgent) => Promise.all([import("./hotel/Hotel"), import("../places/hotel").then((m) => m.hotelBuilt(urgent)), import("../archi/Skin").then((m) => m.preloadSkin("hotel"))]),
  jeux: (urgent) => Promise.all([import("./dreamcore/Playroom"), import("../places/playground").then((m) => m.playBuilt(urgent)), import("../Model").then((m) => m.preloadModels(["carousel", "houseYellow"]))]),
  collines: (urgent) => Promise.all([import("./dreamcore/HillsScene"), import("../places/dreamcore").then((m) => m.hillsBuilt(urgent))]),
  lotissement: (urgent) => Promise.all([import("./dreamcore/SuburbScene"), import("../places/dreamcore").then((m) => m.suburbBuilt(urgent))]),
};
