import { bibleMaps } from "@/data/bibleMaps";
import { farlandsMaps } from "@/data/farlandsMaps";
import { freedomMaps, freedomShopUrl } from "@/data/freedomMaps";
import { frontierMaps } from "@/data/frontierMaps";
import { lifeOfMaps } from "@/data/lifeOfMaps";
import { realms } from "@/data/realms";
import { SITE_URL } from "@/lib/siteCopy";
import type { ItemListEntry } from "@/lib/structuredData";

function assetUrl(src: string) {
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

export const faithRealmItemList = {
  name: "Faith printable study maps",
  items: [...bibleMaps, ...lifeOfMaps].map((map) => ({
    name: map.name,
    url: map.url,
    description: map.tagline,
    image: assetUrl(map.image),
  })) satisfies ItemListEntry[],
};

export const freedomRealmItemList = {
  name: "Freedom printable study maps",
  items: freedomMaps.flatMap((map) => {
    const url = freedomShopUrl(map);
    if (!url) return [];
    const images = [map.image, map.mapImage]
      .filter((src): src is string => Boolean(src))
      .map(assetUrl);
    return [
      {
        name: map.name,
        url,
        description: map.tagline,
        image: images.length > 1 ? images : images[0],
      },
    ];
  }) satisfies ItemListEntry[],
};

export const frontierRealmItemList = {
  name: "Frontier printable study maps",
  items: frontierMaps.map((map) => ({
    name: map.name,
    url: map.url,
    description: map.tagline,
    image: assetUrl(map.image),
  })) satisfies ItemListEntry[],
};

export const farlandsRealmItemList = {
  name: "Farlands printable study map kits",
  items: farlandsMaps.map((map) => ({
    name: map.name,
    url: map.url,
    description: map.tagline,
    image: assetUrl(map.image),
  })) satisfies ItemListEntry[],
};

export const futureRealmItemList = {
  name: "Future AI printable study maps",
  items: realms.map((realm) => ({
    name: realm.name,
    url: realm.mapUrl,
    description: realm.tagline,
    image: assetUrl(realm.image),
  })) satisfies ItemListEntry[],
};