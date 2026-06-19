import { Sky } from "./Sky";
import { Ground } from "./Ground";
import { Backwater } from "./Backwater";
import { PalmGrove } from "./PalmGrove";
import { Foliage } from "./Foliage";
import { Houses } from "./House";
import { Props } from "./Props";

/**
 * The whole Kerala village: sky & light, ground & paddy fields, the backwater
 * canal, palms, foliage, houses and props. Static scenery — the player and
 * camera are mounted separately in App.
 */
export function KeralaVillage() {
  return (
    <group>
      <Sky />
      <Ground />
      <Backwater />
      <Houses />
      <PalmGrove />
      <Foliage />
      <Props />
    </group>
  );
}
