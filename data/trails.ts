import type { PublishedPhoto, Trail } from "@/lib/trail";
import { OWNER_USERNAME } from "./accounts";

// The owner wrote the published trails, so signing in as the owner can edit them.
const SITE_AUTHOR = OWNER_USERNAME;

// Licenses of the sample photos, and the page each one links to.
// Public-domain photos have no license page.
const LICENSE_URLS = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "Public domain": undefined,
} satisfies Record<string, string | undefined>;

type CommonsPhoto = Omit<PublishedPhoto, "kind" | "credit"> & {
  author: string;
  license: keyof typeof LICENSE_URLS;
  /** The photo's file page on Wikimedia Commons. */
  sourceUrl: string;
};

/** A sample photo from Wikimedia Commons, credited as its license asks. */
const fromCommons = ({
  src,
  alt,
  author,
  license,
  sourceUrl,
}: CommonsPhoto): PublishedPhoto => ({
  kind: "published",
  src,
  alt,
  credit: { author, license, licenseUrl: LICENSE_URLS[license], sourceUrl },
});

/**
 * Sample trails standing in for the retired Strapi backend. Distances,
 * elevations and times are approximate; replace them with real entries.
 * The photos are freely licensed ones from Wikimedia Commons, so each carries
 * the credit its license requires (shown under it in the trail's gallery).
 */
export const SAMPLE_TRAILS: Trail[] = [
  {
    id: "joffre-lakes",
    title: "Joffre Lakes",
    location: "Joffre Lakes Provincial Park, BC",
    city: "Pemberton",
    description:
      "Three glacier-fed lakes, each a brighter shade of turquoise than the last. The trail climbs steadily through old-growth forest between them, and the upper lake sits right under the Matier Glacier.",
    difficulty: "Moderate",
    routeType: "Out & Back",
    rating: 5,
    distanceKm: 10,
    elevationM: 470,
    durationMinutes: 210,
    photos: [
      fromCommons({
        src: "/trails/joffre-lakes/lakes-from-matier-glacier.jpg",
        alt:
          "The Joffre Lakes from high on the Matier Glacier, turquoise between forested slopes",
        author: "Madhumanti Mandal",
        license: "CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Joffre_Lakes.jpg",
      }),
      fromCommons({
        src: "/trails/joffre-lakes/middle-lake.jpg",
        alt:
          "Middle Joffre Lake's clear turquoise water, with a stump and rocks in the shallows",
        author: "Nicolas May",
        license: "CC BY-SA 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Middle_Joffre_Lake_Nicolas_May.jpg",
      }),
      fromCommons({
        src: "/trails/joffre-lakes/glacier-above-the-lake.jpg",
        alt:
          "A glacier-capped peak above a turquoise Joffre lake and dark forest",
        author: "Jennifer C.",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Joffre_Lakes_Hike_(19472708926).jpg",
      }),
    ],
    coordinates: [-122.4986, 50.3676],
    createdAt: "2022-07-16T17:00:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "garibaldi-lake",
    title: "Garibaldi Lake",
    location: "Rubble Creek Trailhead, Garibaldi Provincial Park, BC",
    city: "Squamish",
    description:
      "A long switchback climb through cedar and hemlock that opens up at the Barrier viewpoint, then the Taylor Meadows, and finally the impossibly blue Garibaldi Lake.",
    difficulty: "Hard",
    routeType: "Out & Back",
    rating: 5,
    distanceKm: 18,
    elevationM: 950,
    durationMinutes: 360,
    photos: [
      fromCommons({
        src: "/trails/garibaldi-lake/from-panorama-ridge.jpg",
        alt:
          "Deep blue Garibaldi Lake below snowy peaks, seen from Panorama Ridge",
        author: "Madhumanti Mandal",
        license: "CC BY-SA 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Garibaldi_Lake_from_Panorama_Ridge.jpg",
      }),
      fromCommons({
        src: "/trails/garibaldi-lake/battleship-islands.jpg",
        alt:
          "A small island of tall, thin trees reflected in still Garibaldi Lake",
        author: "Andysonic777",
        license: "CC BY-SA 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Garibaldi_Lake_BC.jpg",
      }),
      fromCommons({
        src: "/trails/garibaldi-lake/island-in-autumn.jpg",
        alt:
          "Autumn shrubs on a rocky island in Garibaldi Lake, with glaciers behind",
        author: "Gopi.Perumal",
        license: "CC BY-SA 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Garibaldi_Lake_3.jpg",
      }),
    ],
    coordinates: [-123.0336, 49.9339],
    createdAt: "2022-06-25T16:00:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "quarry-rock",
    title: "Quarry Rock",
    location: "Panorama Park, Deep Cove, North Vancouver, BC",
    city: "North Vancouver",
    description:
      "A short forest walk from Deep Cove to a granite bluff overlooking Indian Arm. Busy on weekends, but the view for the effort is hard to beat.",
    difficulty: "Easy",
    routeType: "Out & Back",
    rating: 4,
    distanceKm: 4,
    elevationM: 100,
    durationMinutes: 75,
    photos: [
      fromCommons({
        src: "/trails/quarry-rock/view-over-indian-arm.jpg",
        alt:
          "Indian Arm and its forested islands, seen through the trees from Quarry Rock",
        author: "Xicotencatl",
        license: "CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Deep_Cove_2.jpg",
      }),
      fromCommons({
        src: "/trails/quarry-rock/on-the-rock.jpg",
        alt: "Hikers on the bare granite top of Quarry Rock, above the water",
        author: "Guilhem Vellut",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Quarry_Rock_@_Baden_Powell_Trail_Lynn_Valley_to_Deep_Cove_(5825057804).jpg",
      }),
    ],
    coordinates: [-122.9446, 49.33],
    createdAt: "2022-05-08T18:30:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "grouse-grind",
    title: "Grouse Grind",
    location: "6400 Nancy Greene Way, North Vancouver, BC",
    city: "North Vancouver",
    description:
      "Mother Nature's Stairmaster: almost 2,900 steps straight up the face of Grouse Mountain. Take the gondola back down.",
    difficulty: "Hard",
    routeType: "Point to Point",
    rating: 3,
    distanceKm: 3,
    elevationM: 850,
    durationMinutes: 90,
    photos: [
      fromCommons({
        src: "/trails/grouse-grind/burrard-inlet-from-grouse.jpg",
        alt:
          "West Vancouver and Burrard Inlet from snowy Grouse Mountain, beside a gondola tower",
        author: "PhilipRJ 89",
        license: "CC BY-SA 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Grouse_Mountain_View.jpg",
      }),
      fromCommons({
        src: "/trails/grouse-grind/the-steps.jpg",
        alt: "Rough wooden steps climbing the Grouse Grind through the forest",
        author: "Exien",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Grouse_grind_steps.jpg",
      }),
    ],
    coordinates: [-123.0818, 49.3717],
    createdAt: "2022-04-23T15:45:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "lynn-loop",
    title: "Lynn Loop",
    location: "Lynn Headwaters Regional Park, North Vancouver, BC",
    city: "North Vancouver",
    description:
      "A gentle loop along Lynn Creek and back through mossy second-growth forest. A good one for rainy days.",
    difficulty: "Easy",
    routeType: "Loop",
    rating: 4,
    distanceKm: 5,
    elevationM: 200,
    durationMinutes: 100,
    photos: [
      fromCommons({
        src: "/trails/lynn-loop/lynn-creek.jpg",
        alt: "Lynn Creek running clear over boulders below a footbridge",
        author: "GoToVan",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lynn_Headwaters_(7016878681).jpg",
      }),
      fromCommons({
        src: "/trails/lynn-loop/boardwalk.jpg",
        alt: "A wooden boardwalk through ferns and tall forest",
        author: "GoToVan",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lynn_Headwaters_(6870726938).jpg",
      }),
      fromCommons({
        src: "/trails/lynn-loop/old-growth-stumps.jpg",
        alt: "Huge moss-covered old-growth stumps among younger trees",
        author: "GoToVan",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lynn_Headwaters_(6870733180).jpg",
      }),
    ],
    coordinates: [-123.0215, 49.3518],
    createdAt: "2022-03-12T19:00:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "stawamus-chief",
    title: "Stawamus Chief",
    location: "Stawamus Chief Provincial Park, Squamish, BC",
    city: "Squamish",
    description:
      "Wooden stairs, ladders and chains up to the First Peak, with Howe Sound spread out below. Not for anyone nervous about exposure.",
    difficulty: "Hard",
    routeType: "Out & Back",
    rating: 4,
    distanceKm: 4,
    elevationM: 600,
    durationMinutes: 180,
    photos: [
      fromCommons({
        src: "/trails/stawamus-chief/the-chief.jpg",
        alt: "The bare granite face of the Stawamus Chief, seen from below",
        author: "Stephenrees",
        license: "CC BY-SA 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Stawamus_Chief,_Squamish,_BC.JPG",
      }),
      fromCommons({
        src: "/trails/stawamus-chief/howe-sound-from-first-peak.jpg",
        alt:
          "Howe Sound and the mountains around it, seen from the Chief's First Peak",
        author: "Trougnouf",
        license: "CC BY 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Stawamus_Chief_Provincial_Park,_BC_(DSCF7644).jpg",
      }),
      fromCommons({
        src: "/trails/stawamus-chief/south-peak.jpg",
        alt:
          "The Chief's rounded South Peak, seen across granite slabs from the Centre Peak",
        author: "Clayoquot",
        license: "CC BY-SA 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Stawamus_Chief_South_Peak.JPG",
      }),
    ],
    coordinates: [-123.1367, 49.6843],
    createdAt: "2022-08-20T16:15:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "elfin-lakes",
    title: "Elfin Lakes",
    location: "Diamond Head Trailhead, Garibaldi Provincial Park, BC",
    city: "Squamish",
    description:
      "A wide old road climbs to Red Heather Meadows, then rolls along Paul Ridge with Mamquam Mountain on the horizon all the way to the two small lakes.",
    difficulty: "Moderate",
    routeType: "Out & Back",
    rating: 5,
    distanceKm: 22,
    elevationM: 600,
    durationMinutes: 420,
    photos: [
      fromCommons({
        src: "/trails/elfin-lakes/lakes-and-opal-cone.jpg",
        alt:
          "The Elfin Lakes and their hut in an alpine meadow, below Opal Cone and the Garibaldi glaciers",
        author: "Andysonic777",
        license: "CC BY 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Elfin_Lakes,_Opal_Cone.jpg",
      }),
      fromCommons({
        src: "/trails/elfin-lakes/meadow-and-peaks.jpg",
        alt:
          "Subalpine firs on a meadow ridge near Elfin Lakes, with snowy peaks behind",
        author: "Davidwegan",
        license: "CC BY-SA 4.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Near_Elfin_Lakes_in_Garibaldi_Provincial_Park.jpg",
      }),
      fromCommons({
        src: "/trails/elfin-lakes/lakes-in-the-mist.jpg",
        alt: "The Elfin Lakes and a few trees in low cloud",
        author: "Jennifer C.",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Red_Heather_-_Elfin_Lakes_in_the_Mist_(28840339626).jpg",
      }),
    ],
    coordinates: [-123.0461, 49.7894],
    createdAt: "2022-09-03T15:30:00.000Z",
    author: SITE_AUTHOR,
  },
  {
    id: "lake-agnes-tea-house",
    title: "Lake Agnes Tea House",
    location: "Lake Louise, AB",
    city: "Lake Louise",
    description:
      "From the shore of Lake Louise up past Mirror Lake to a tea house that has served hikers since 1905. Bring cash for the tea.",
    difficulty: "Moderate",
    routeType: "Out & Back",
    rating: 4,
    distanceKm: 7,
    elevationM: 400,
    durationMinutes: 150,
    photos: [
      fromCommons({
        src: "/trails/lake-agnes-tea-house/tea-house.jpg",
        alt:
          "The Lake Agnes Tea House on the shore of Lake Agnes, below cliffs and distant peaks",
        author: "qwesy qwesy",
        license: "CC BY 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lake_Agnes_Tea_House_-_panoramio.jpg",
      }),
      fromCommons({
        src: "/trails/lake-agnes-tea-house/lake-agnes.jpg",
        alt: "Turquoise Lake Agnes with a driftwood log, below jagged peaks",
        author: "Jonathan Mueller",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lake_Agnes,_Banff_NP_Alberta_Canada.jpg",
      }),
      fromCommons({
        src: "/trails/lake-agnes-tea-house/lake-louise-from-the-trail.jpg",
        alt:
          "Lake Louise far below, seen down the valley from the Lake Agnes trail",
        author: "Pete Klosterman",
        license: "CC BY 2.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Lake_Louise_from_the_Lake_Agnes_Trail.jpg",
      }),
    ],
    coordinates: [-116.2441, 51.4166],
    createdAt: "2022-10-01T17:20:00.000Z",
    author: SITE_AUTHOR,
  },
];
