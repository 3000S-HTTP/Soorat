// AUTO-GENERATED from the reference client bundle (RetroEditor chunk), then
// extended for SOORAT.
// Feature artwork: 383 reference parts across 13 categories + 30 generated
// upper-body/clothing parts in the `body` category.

export type Asset = {
  id: string;
  /** Vector artwork, used both for the library thumbnail fallback and the canvas. */
  src: string;
  /** Pre-rasterised WebP thumbnail used in the library grids. */
  thumbnailSrc?: string;
};

export type CategoryKey =
  | "body"
  | "chin"
  | "eyes"
  | "nose"
  | "mouth"
  | "hair"
  | "eyebrows"
  | "ears"
  | "facialHair"
  | "beard"
  | "mustache"
  | "wrinkles"
  | "details"
  | "glasses";

export type Category = { key: CategoryKey; label: string; folder: string };

/** Left-to-right order of the category strip and the category <select>. */
export const CATEGORIES: Category[] = [
  {
    "key": "body",
    "label": "Body",
    "folder": "bodies"
  },
  {
    "key": "chin",
    "label": "Chin",
    "folder": "chins"
  },
  {
    "key": "eyes",
    "label": "Eyes",
    "folder": "eyes"
  },
  {
    "key": "nose",
    "label": "Nose",
    "folder": "noses"
  },
  {
    "key": "mouth",
    "label": "Mouth",
    "folder": "mouths"
  },
  {
    "key": "hair",
    "label": "Hair",
    "folder": "hair"
  },
  {
    "key": "eyebrows",
    "label": "Eyebrows",
    "folder": "eyebrows"
  },
  {
    "key": "ears",
    "label": "Ears",
    "folder": "ears"
  },
  {
    "key": "facialHair",
    "label": "Facial Hair",
    "folder": "facial-hair"
  },
  {
    "key": "beard",
    "label": "Beard",
    "folder": "beards"
  },
  {
    "key": "mustache",
    "label": "Mustache",
    "folder": "mustaches"
  },
  {
    "key": "wrinkles",
    "label": "Wrinkles",
    "folder": "wrinkles"
  },
  {
    "key": "details",
    "label": "Details",
    "folder": "details"
  },
  {
    "key": "glasses",
    "label": "Glasses",
    "folder": "glasses"
  }
];

/** Every selectable part. The keys are the canonical category keys. */
export const CATALOG: Record<CategoryKey, Asset[]> = {
  "body": [
    { "id": "001", "src": "/identikit/bodies/001.svg" },
    { "id": "002", "src": "/identikit/bodies/002.svg" },
    { "id": "003", "src": "/identikit/bodies/003.svg" },
    { "id": "004", "src": "/identikit/bodies/004.svg" },
    { "id": "005", "src": "/identikit/bodies/005.svg" },
    { "id": "006", "src": "/identikit/bodies/006.svg" },
    { "id": "007", "src": "/identikit/bodies/007.svg" },
    { "id": "008", "src": "/identikit/bodies/008.svg" },
    { "id": "009", "src": "/identikit/bodies/009.svg" },
    { "id": "010", "src": "/identikit/bodies/010.svg" },
    { "id": "011", "src": "/identikit/bodies/011.svg" },
    { "id": "012", "src": "/identikit/bodies/012.svg" },
    { "id": "013", "src": "/identikit/bodies/013.svg" },
    { "id": "014", "src": "/identikit/bodies/014.svg" },
    { "id": "015", "src": "/identikit/bodies/015.svg" },
    { "id": "016", "src": "/identikit/bodies/016.svg" },
    { "id": "017", "src": "/identikit/bodies/017.svg" },
    { "id": "018", "src": "/identikit/bodies/018.svg" },
    { "id": "019", "src": "/identikit/bodies/019.svg" },
    { "id": "020", "src": "/identikit/bodies/020.svg" },
    { "id": "021", "src": "/identikit/bodies/021.svg" },
    { "id": "022", "src": "/identikit/bodies/022.svg" },
    { "id": "023", "src": "/identikit/bodies/023.svg" },
    { "id": "024", "src": "/identikit/bodies/024.svg" },
    { "id": "025", "src": "/identikit/bodies/025.svg" },
    { "id": "026", "src": "/identikit/bodies/026.svg" },
    { "id": "027", "src": "/identikit/bodies/027.svg" },
    { "id": "028", "src": "/identikit/bodies/028.svg" },
    { "id": "029", "src": "/identikit/bodies/029.svg" },
    { "id": "030", "src": "/identikit/bodies/030.svg" }
  ],
  "eyes": [
    {
      "id": "001",
      "src": "/identikit/eyes/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/99a7e9e3f6d8.webp"
    },
    {
      "id": "002",
      "src": "/identikit/eyes/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/13647f0fd431.webp"
    },
    {
      "id": "003",
      "src": "/identikit/eyes/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/b1f2443f835c.webp"
    },
    {
      "id": "004",
      "src": "/identikit/eyes/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/ba9f6f227282.webp"
    },
    {
      "id": "005",
      "src": "/identikit/eyes/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/479dee407ad7.webp"
    },
    {
      "id": "006",
      "src": "/identikit/eyes/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/a2a8789f85e6.webp"
    },
    {
      "id": "007",
      "src": "/identikit/eyes/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/9b11f09968e9.webp"
    },
    {
      "id": "008",
      "src": "/identikit/eyes/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/e29b1052b94b.webp"
    },
    {
      "id": "009",
      "src": "/identikit/eyes/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/a85df429b456.webp"
    },
    {
      "id": "010",
      "src": "/identikit/eyes/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/1b1fdf1e0d15.webp"
    },
    {
      "id": "011",
      "src": "/identikit/eyes/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/9c3b24295680.webp"
    },
    {
      "id": "012",
      "src": "/identikit/eyes/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/c967aa2218a6.webp"
    },
    {
      "id": "013",
      "src": "/identikit/eyes/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/8eb64abfb8e8.webp"
    },
    {
      "id": "014",
      "src": "/identikit/eyes/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/6cd1c5d36816.webp"
    },
    {
      "id": "015",
      "src": "/identikit/eyes/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/bfa71b83906d.webp"
    },
    {
      "id": "016",
      "src": "/identikit/eyes/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/20ed4f4873fa.webp"
    },
    {
      "id": "017",
      "src": "/identikit/eyes/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/5aec208a9b65.webp"
    },
    {
      "id": "018",
      "src": "/identikit/eyes/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/056f7a2506f2.webp"
    },
    {
      "id": "019",
      "src": "/identikit/eyes/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/e7ef83d3ba5e.webp"
    },
    {
      "id": "020",
      "src": "/identikit/eyes/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/001d7c206626.webp"
    },
    {
      "id": "021",
      "src": "/identikit/eyes/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/39f878bb123b.webp"
    },
    {
      "id": "022",
      "src": "/identikit/eyes/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/8e0888ac8280.webp"
    },
    {
      "id": "023",
      "src": "/identikit/eyes/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/c54270dd64c2.webp"
    },
    {
      "id": "024",
      "src": "/identikit/eyes/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/d4efc10b0599.webp"
    },
    {
      "id": "025",
      "src": "/identikit/eyes/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/5e5e9a579035.webp"
    },
    {
      "id": "026",
      "src": "/identikit/eyes/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/7747693cf8d0.webp"
    },
    {
      "id": "027",
      "src": "/identikit/eyes/027.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/0046d212906d.webp"
    },
    {
      "id": "028",
      "src": "/identikit/eyes/028.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/e256592ce71b.webp"
    },
    {
      "id": "029",
      "src": "/identikit/eyes/029.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/0aa7cbd363e8.webp"
    },
    {
      "id": "030",
      "src": "/identikit/eyes/030.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/00929efc5170.webp"
    },
    {
      "id": "031",
      "src": "/identikit/eyes/031.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/dff10baffc74.webp"
    },
    {
      "id": "032",
      "src": "/identikit/eyes/032.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/9cc53a175780.webp"
    },
    {
      "id": "033",
      "src": "/identikit/eyes/033.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/3682c1287018.webp"
    },
    {
      "id": "034",
      "src": "/identikit/eyes/034.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/0a2da8f16954.webp"
    },
    {
      "id": "035",
      "src": "/identikit/eyes/035.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/8a690fc5e7a2.webp"
    },
    {
      "id": "036",
      "src": "/identikit/eyes/036.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/1dd09ad23694.webp"
    },
    {
      "id": "037",
      "src": "/identikit/eyes/037.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/396f250fe1b8.webp"
    },
    {
      "id": "038",
      "src": "/identikit/eyes/038.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/63179394f047.webp"
    },
    {
      "id": "039",
      "src": "/identikit/eyes/039.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/7a705a958b62.webp"
    },
    {
      "id": "040",
      "src": "/identikit/eyes/040.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/24d5d45699ae.webp"
    },
    {
      "id": "041",
      "src": "/identikit/eyes/041.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/6cb30f443d6b.webp"
    },
    {
      "id": "042",
      "src": "/identikit/eyes/042.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/6333ecf230ca.webp"
    },
    {
      "id": "043",
      "src": "/identikit/eyes/043.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/981013f4deae.webp"
    },
    {
      "id": "044",
      "src": "/identikit/eyes/044.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/67758eb59a77.webp"
    },
    {
      "id": "045",
      "src": "/identikit/eyes/045.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/87295ff920d1.webp"
    },
    {
      "id": "046",
      "src": "/identikit/eyes/046.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/ccfe8bfc1320.webp"
    },
    {
      "id": "047",
      "src": "/identikit/eyes/047.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/4bffe8d8fafd.webp"
    },
    {
      "id": "048",
      "src": "/identikit/eyes/048.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/26745bf9a72d.webp"
    },
    {
      "id": "049",
      "src": "/identikit/eyes/049.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/c8ae6ed3902e.webp"
    },
    {
      "id": "050",
      "src": "/identikit/eyes/050.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/05ad6a5501a1.webp"
    },
    {
      "id": "051",
      "src": "/identikit/eyes/051.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/becfedfe3f0b.webp"
    },
    {
      "id": "052",
      "src": "/identikit/eyes/052.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/2223594bcd0c.webp"
    },
    {
      "id": "053",
      "src": "/identikit/eyes/053.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/2054fecad2ba.webp"
    },
    {
      "id": "054",
      "src": "/identikit/eyes/054.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/804dd32d6224.webp"
    },
    {
      "id": "055",
      "src": "/identikit/eyes/055.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/8f05e987475c.webp"
    },
    {
      "id": "056",
      "src": "/identikit/eyes/056.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/a0575db5f7e0.webp"
    },
    {
      "id": "057",
      "src": "/identikit/eyes/057.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyes/dd0622a9e203.webp"
    }
  ],
  "nose": [
    {
      "id": "001",
      "src": "/identikit/noses/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/c29b5a3b815f.webp"
    },
    {
      "id": "002",
      "src": "/identikit/noses/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/edce41ff44b6.webp"
    },
    {
      "id": "003",
      "src": "/identikit/noses/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/be75ce60fa5e.webp"
    },
    {
      "id": "004",
      "src": "/identikit/noses/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/fffbc4ba4bd8.webp"
    },
    {
      "id": "005",
      "src": "/identikit/noses/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/b6546c90deec.webp"
    },
    {
      "id": "006",
      "src": "/identikit/noses/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/05e73591c505.webp"
    },
    {
      "id": "007",
      "src": "/identikit/noses/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/e108f323791a.webp"
    },
    {
      "id": "008",
      "src": "/identikit/noses/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/9b1af3ad3b0e.webp"
    },
    {
      "id": "009",
      "src": "/identikit/noses/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/c5ef794e656d.webp"
    },
    {
      "id": "010",
      "src": "/identikit/noses/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/0c1bac629ec7.webp"
    },
    {
      "id": "011",
      "src": "/identikit/noses/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/b219ba200a48.webp"
    },
    {
      "id": "012",
      "src": "/identikit/noses/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/0e9ab86853a8.webp"
    },
    {
      "id": "013",
      "src": "/identikit/noses/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/9e919dd14c21.webp"
    },
    {
      "id": "014",
      "src": "/identikit/noses/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/4a2995fbf441.webp"
    },
    {
      "id": "015",
      "src": "/identikit/noses/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/daec96cfa7eb.webp"
    },
    {
      "id": "016",
      "src": "/identikit/noses/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/153adf9283b7.webp"
    },
    {
      "id": "017",
      "src": "/identikit/noses/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/434fab0b6004.webp"
    },
    {
      "id": "018",
      "src": "/identikit/noses/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/711097027d1a.webp"
    },
    {
      "id": "019",
      "src": "/identikit/noses/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/24aee249c07a.webp"
    },
    {
      "id": "020",
      "src": "/identikit/noses/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/9593482f8df7.webp"
    },
    {
      "id": "021",
      "src": "/identikit/noses/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/3b27376dc823.webp"
    },
    {
      "id": "022",
      "src": "/identikit/noses/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/5dded6a1e9c9.webp"
    },
    {
      "id": "023",
      "src": "/identikit/noses/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/7ff84d276976.webp"
    },
    {
      "id": "024",
      "src": "/identikit/noses/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/8ffb1983413b.webp"
    },
    {
      "id": "025",
      "src": "/identikit/noses/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/4b0b9ffa60e6.webp"
    },
    {
      "id": "026",
      "src": "/identikit/noses/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/c2b31cdc2fc1.webp"
    },
    {
      "id": "027",
      "src": "/identikit/noses/027.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/4da3e765e9ed.webp"
    },
    {
      "id": "028",
      "src": "/identikit/noses/028.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/471596e92c8b.webp"
    },
    {
      "id": "029",
      "src": "/identikit/noses/029.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/0f4d35cb960e.webp"
    },
    {
      "id": "030",
      "src": "/identikit/noses/030.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/e79a2bc6a976.webp"
    },
    {
      "id": "031",
      "src": "/identikit/noses/031.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/5201dee24c3f.webp"
    },
    {
      "id": "032",
      "src": "/identikit/noses/032.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/b34fd78276c7.webp"
    },
    {
      "id": "033",
      "src": "/identikit/noses/033.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/17087b088fa2.webp"
    },
    {
      "id": "034",
      "src": "/identikit/noses/034.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/016baeec4a02.webp"
    },
    {
      "id": "035",
      "src": "/identikit/noses/035.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/d5f24a77299e.webp"
    },
    {
      "id": "036",
      "src": "/identikit/noses/036.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/f39d2a891037.webp"
    },
    {
      "id": "037",
      "src": "/identikit/noses/037.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/88162d631401.webp"
    },
    {
      "id": "038",
      "src": "/identikit/noses/038.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/173f9295bf4b.webp"
    },
    {
      "id": "039",
      "src": "/identikit/noses/039.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/e1643b177df5.webp"
    },
    {
      "id": "040",
      "src": "/identikit/noses/040.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/dff83bbf9d48.webp"
    },
    {
      "id": "041",
      "src": "/identikit/noses/041.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/17afa7da95ad.webp"
    },
    {
      "id": "042",
      "src": "/identikit/noses/042.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/446b588d7774.webp"
    },
    {
      "id": "043",
      "src": "/identikit/noses/043.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/55c59fa95e8f.webp"
    },
    {
      "id": "044",
      "src": "/identikit/noses/044.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/ad669ee0f726.webp"
    },
    {
      "id": "045",
      "src": "/identikit/noses/045.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/2c8d9f85731c.webp"
    },
    {
      "id": "046",
      "src": "/identikit/noses/046.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/b2371899df11.webp"
    },
    {
      "id": "047",
      "src": "/identikit/noses/047.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/14ebe90fb728.webp"
    },
    {
      "id": "048",
      "src": "/identikit/noses/048.svg",
      "thumbnailSrc": "/identikit-thumbnails/noses/c10c22de381e.webp"
    }
  ],
  "mouth": [
    {
      "id": "001",
      "src": "/identikit/mouths/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/fe894b4a5453.webp"
    },
    {
      "id": "002",
      "src": "/identikit/mouths/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/5a8a3daab9ac.webp"
    },
    {
      "id": "003",
      "src": "/identikit/mouths/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0e1f2830ab06.webp"
    },
    {
      "id": "004",
      "src": "/identikit/mouths/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/49ac1cab6427.webp"
    },
    {
      "id": "005",
      "src": "/identikit/mouths/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b64f2967b656.webp"
    },
    {
      "id": "006",
      "src": "/identikit/mouths/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0e08b7cee037.webp"
    },
    {
      "id": "007",
      "src": "/identikit/mouths/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/101259b886ce.webp"
    },
    {
      "id": "008",
      "src": "/identikit/mouths/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/efe5067211ac.webp"
    },
    {
      "id": "009",
      "src": "/identikit/mouths/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0415b5994e18.webp"
    },
    {
      "id": "010",
      "src": "/identikit/mouths/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/f262badfc817.webp"
    },
    {
      "id": "011",
      "src": "/identikit/mouths/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/83d860565b6f.webp"
    },
    {
      "id": "012",
      "src": "/identikit/mouths/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/74941d5d5a24.webp"
    },
    {
      "id": "013",
      "src": "/identikit/mouths/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/206d770f63d4.webp"
    },
    {
      "id": "014",
      "src": "/identikit/mouths/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b1cd5ee2d191.webp"
    },
    {
      "id": "015",
      "src": "/identikit/mouths/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/a1f90cda1dfc.webp"
    },
    {
      "id": "016",
      "src": "/identikit/mouths/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0a7d09b52c34.webp"
    },
    {
      "id": "017",
      "src": "/identikit/mouths/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/c7214035f78b.webp"
    },
    {
      "id": "018",
      "src": "/identikit/mouths/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/2207b3407329.webp"
    },
    {
      "id": "019",
      "src": "/identikit/mouths/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b19d392523ce.webp"
    },
    {
      "id": "020",
      "src": "/identikit/mouths/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/37825baafd14.webp"
    },
    {
      "id": "021",
      "src": "/identikit/mouths/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/ec55c5efb07e.webp"
    },
    {
      "id": "022",
      "src": "/identikit/mouths/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0b0bca0d90ad.webp"
    },
    {
      "id": "023",
      "src": "/identikit/mouths/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/efe5067211ac.webp"
    },
    {
      "id": "024",
      "src": "/identikit/mouths/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/dc70159482be.webp"
    },
    {
      "id": "025",
      "src": "/identikit/mouths/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/60ae7b26dfa1.webp"
    },
    {
      "id": "026",
      "src": "/identikit/mouths/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/950856cf6b3b.webp"
    },
    {
      "id": "027",
      "src": "/identikit/mouths/027.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/9374ff8c3793.webp"
    },
    {
      "id": "028",
      "src": "/identikit/mouths/028.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b268332eabb1.webp"
    },
    {
      "id": "029",
      "src": "/identikit/mouths/029.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/7fe6fa986704.webp"
    },
    {
      "id": "030",
      "src": "/identikit/mouths/030.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/17b8c3647825.webp"
    },
    {
      "id": "031",
      "src": "/identikit/mouths/031.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/6d225c3a6968.webp"
    },
    {
      "id": "032",
      "src": "/identikit/mouths/032.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/febdb4a5845e.webp"
    },
    {
      "id": "033",
      "src": "/identikit/mouths/033.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/bc2da34bc1a8.webp"
    },
    {
      "id": "034",
      "src": "/identikit/mouths/034.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/762dc43d12ff.webp"
    },
    {
      "id": "035",
      "src": "/identikit/mouths/035.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0edfa166270a.webp"
    },
    {
      "id": "036",
      "src": "/identikit/mouths/036.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/f815d837dbd8.webp"
    },
    {
      "id": "037",
      "src": "/identikit/mouths/037.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/cf39018e90b3.webp"
    },
    {
      "id": "038",
      "src": "/identikit/mouths/038.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/2aa24d94dc94.webp"
    },
    {
      "id": "039",
      "src": "/identikit/mouths/039.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/d1eca043d518.webp"
    },
    {
      "id": "040",
      "src": "/identikit/mouths/040.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/daa46927d3a2.webp"
    },
    {
      "id": "041",
      "src": "/identikit/mouths/041.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/13ff39cafd26.webp"
    },
    {
      "id": "042",
      "src": "/identikit/mouths/042.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/d47d8c040c96.webp"
    },
    {
      "id": "043",
      "src": "/identikit/mouths/043.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/e6d68ee3bd02.webp"
    },
    {
      "id": "044",
      "src": "/identikit/mouths/044.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/506dc5bc98a2.webp"
    },
    {
      "id": "045",
      "src": "/identikit/mouths/045.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/ad191b87fb80.webp"
    },
    {
      "id": "046",
      "src": "/identikit/mouths/046.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/84050b863d53.webp"
    },
    {
      "id": "047",
      "src": "/identikit/mouths/047.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/5ca5b66e30ea.webp"
    },
    {
      "id": "048",
      "src": "/identikit/mouths/048.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b26b3fe8d95b.webp"
    },
    {
      "id": "049",
      "src": "/identikit/mouths/049.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/497e17db5303.webp"
    },
    {
      "id": "050",
      "src": "/identikit/mouths/050.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/d12dac396b88.webp"
    },
    {
      "id": "051",
      "src": "/identikit/mouths/051.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/532bb3186102.webp"
    },
    {
      "id": "052",
      "src": "/identikit/mouths/052.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/cf2eff1e6b3e.webp"
    },
    {
      "id": "053",
      "src": "/identikit/mouths/053.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0cf93d02706d.webp"
    },
    {
      "id": "054",
      "src": "/identikit/mouths/054.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/0dad9d8385d4.webp"
    },
    {
      "id": "055",
      "src": "/identikit/mouths/055.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/7f925675634e.webp"
    },
    {
      "id": "056",
      "src": "/identikit/mouths/056.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/b020eb82c171.webp"
    },
    {
      "id": "057",
      "src": "/identikit/mouths/057.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/2c1230fc69d9.webp"
    },
    {
      "id": "058",
      "src": "/identikit/mouths/058.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/5e4ee5ef0aee.webp"
    },
    {
      "id": "059",
      "src": "/identikit/mouths/059.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/606817a8b35a.webp"
    },
    {
      "id": "060",
      "src": "/identikit/mouths/060.svg",
      "thumbnailSrc": "/identikit-thumbnails/mouths/14bfda2093b1.webp"
    }
  ],
  "hair": [
    {
      "id": "001",
      "src": "/identikit/hair/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/b5d49a0e26f7.webp"
    },
    {
      "id": "002",
      "src": "/identikit/hair/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/078972777e3f.webp"
    },
    {
      "id": "003",
      "src": "/identikit/hair/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/18cfab03ecfb.webp"
    },
    {
      "id": "004",
      "src": "/identikit/hair/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/a9f8157c1b27.webp"
    },
    {
      "id": "005",
      "src": "/identikit/hair/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5e590b29505f.webp"
    },
    {
      "id": "006",
      "src": "/identikit/hair/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/7bc7148935e0.webp"
    },
    {
      "id": "007",
      "src": "/identikit/hair/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/14162966c0e2.webp"
    },
    {
      "id": "008",
      "src": "/identikit/hair/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/35a677a82709.webp"
    },
    {
      "id": "009",
      "src": "/identikit/hair/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/360f4832323d.webp"
    },
    {
      "id": "010",
      "src": "/identikit/hair/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/b9d7529618e3.webp"
    },
    {
      "id": "011",
      "src": "/identikit/hair/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/825a0226c205.webp"
    },
    {
      "id": "012",
      "src": "/identikit/hair/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/4ee6fc278a90.webp"
    },
    {
      "id": "013",
      "src": "/identikit/hair/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/3400d32d3a2c.webp"
    },
    {
      "id": "014",
      "src": "/identikit/hair/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e063f24f8659.webp"
    },
    {
      "id": "015",
      "src": "/identikit/hair/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/633d2fc153d2.webp"
    },
    {
      "id": "016",
      "src": "/identikit/hair/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/779ddc42668a.webp"
    },
    {
      "id": "017",
      "src": "/identikit/hair/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/b8800f5f5f32.webp"
    },
    {
      "id": "018",
      "src": "/identikit/hair/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/8b6401a96eab.webp"
    },
    {
      "id": "019",
      "src": "/identikit/hair/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/d4074b0a6ce2.webp"
    },
    {
      "id": "020",
      "src": "/identikit/hair/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/90d6684152c3.webp"
    },
    {
      "id": "021",
      "src": "/identikit/hair/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/59f9530b37a9.webp"
    },
    {
      "id": "022",
      "src": "/identikit/hair/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/aae891cd832f.webp"
    },
    {
      "id": "023",
      "src": "/identikit/hair/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/8f245cfa4cd8.webp"
    },
    {
      "id": "024",
      "src": "/identikit/hair/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/be6b58821947.webp"
    },
    {
      "id": "025",
      "src": "/identikit/hair/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5180ed462513.webp"
    },
    {
      "id": "026",
      "src": "/identikit/hair/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/95584c0d5cf1.webp"
    },
    {
      "id": "027",
      "src": "/identikit/hair/027.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5916316be117.webp"
    },
    {
      "id": "028",
      "src": "/identikit/hair/028.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/aca296d95d99.webp"
    },
    {
      "id": "029",
      "src": "/identikit/hair/029.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/644f61fb1180.webp"
    },
    {
      "id": "030",
      "src": "/identikit/hair/030.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/0b84164d0f94.webp"
    },
    {
      "id": "031",
      "src": "/identikit/hair/031.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/a6b2731ac20f.webp"
    },
    {
      "id": "032",
      "src": "/identikit/hair/032.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/fd6feb8ed829.webp"
    },
    {
      "id": "033",
      "src": "/identikit/hair/033.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/53d996f13d54.webp"
    },
    {
      "id": "034",
      "src": "/identikit/hair/034.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/396811834fc8.webp"
    },
    {
      "id": "035",
      "src": "/identikit/hair/035.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/4e7c173c5474.webp"
    },
    {
      "id": "036",
      "src": "/identikit/hair/036.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/f2640b2d76cd.webp"
    },
    {
      "id": "037",
      "src": "/identikit/hair/037.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/8b046e8028d1.webp"
    },
    {
      "id": "038",
      "src": "/identikit/hair/038.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/2815badcc78d.webp"
    },
    {
      "id": "039",
      "src": "/identikit/hair/039.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/9e329e10f8d8.webp"
    },
    {
      "id": "040",
      "src": "/identikit/hair/040.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/a9ffc61d7185.webp"
    },
    {
      "id": "041",
      "src": "/identikit/hair/041.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/9fbbbecc2cba.webp"
    },
    {
      "id": "042",
      "src": "/identikit/hair/042.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/7cae66612a95.webp"
    },
    {
      "id": "043",
      "src": "/identikit/hair/043.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e7acee5095b2.webp"
    },
    {
      "id": "044",
      "src": "/identikit/hair/044.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/1e29c6013714.webp"
    },
    {
      "id": "045",
      "src": "/identikit/hair/045.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/9515d4420ef3.webp"
    },
    {
      "id": "046",
      "src": "/identikit/hair/046.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/dfdaba9df127.webp"
    },
    {
      "id": "047",
      "src": "/identikit/hair/047.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/4db4d79a3f21.webp"
    },
    {
      "id": "048",
      "src": "/identikit/hair/048.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e5d8b5f61601.webp"
    },
    {
      "id": "049",
      "src": "/identikit/hair/049.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/f503d0ff6b60.webp"
    },
    {
      "id": "050",
      "src": "/identikit/hair/050.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/78026382b9b8.webp"
    },
    {
      "id": "051",
      "src": "/identikit/hair/051.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5317507899a1.webp"
    },
    {
      "id": "052",
      "src": "/identikit/hair/052.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/8811afdb2b0b.webp"
    },
    {
      "id": "053",
      "src": "/identikit/hair/053.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/46a9f0243cb3.webp"
    },
    {
      "id": "054",
      "src": "/identikit/hair/054.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/7e15f68cabc6.webp"
    },
    {
      "id": "055",
      "src": "/identikit/hair/055.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/874136a8ce33.webp"
    },
    {
      "id": "056",
      "src": "/identikit/hair/056.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/9ca1f3e588eb.webp"
    },
    {
      "id": "057",
      "src": "/identikit/hair/057.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/9ed4168938d6.webp"
    },
    {
      "id": "058",
      "src": "/identikit/hair/058.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/c76fe1e82d03.webp"
    },
    {
      "id": "059",
      "src": "/identikit/hair/059.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/215b27f8935b.webp"
    },
    {
      "id": "060",
      "src": "/identikit/hair/060.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/7f0359255a0c.webp"
    },
    {
      "id": "061",
      "src": "/identikit/hair/061.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/eb9c57927722.webp"
    },
    {
      "id": "062",
      "src": "/identikit/hair/062.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/26efd1a8fe41.webp"
    },
    {
      "id": "063",
      "src": "/identikit/hair/063.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/18408f8fa8ad.webp"
    },
    {
      "id": "064",
      "src": "/identikit/hair/064.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/0cf1309be509.webp"
    },
    {
      "id": "065",
      "src": "/identikit/hair/065.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e93943a42193.webp"
    },
    {
      "id": "066",
      "src": "/identikit/hair/066.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/761ffece3b36.webp"
    },
    {
      "id": "067",
      "src": "/identikit/hair/067.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/2845f136ae37.webp"
    },
    {
      "id": "068",
      "src": "/identikit/hair/068.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/097c25032015.webp"
    },
    {
      "id": "069",
      "src": "/identikit/hair/069.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5d1522f6fc12.webp"
    },
    {
      "id": "070",
      "src": "/identikit/hair/070.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/d396dabc6bf9.webp"
    },
    {
      "id": "071",
      "src": "/identikit/hair/071.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/cdbb326c8b8c.webp"
    },
    {
      "id": "072",
      "src": "/identikit/hair/072.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5816537c6f28.webp"
    },
    {
      "id": "073",
      "src": "/identikit/hair/073.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/b2d99ee908ac.webp"
    },
    {
      "id": "074",
      "src": "/identikit/hair/074.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/1ecbcf8f6d54.webp"
    },
    {
      "id": "075",
      "src": "/identikit/hair/075.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e565bee551f1.webp"
    },
    {
      "id": "076",
      "src": "/identikit/hair/076.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/a3309d5e0f29.webp"
    },
    {
      "id": "077",
      "src": "/identikit/hair/077.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/ceec82c6e9e4.webp"
    },
    {
      "id": "078",
      "src": "/identikit/hair/078.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/2bbf35d5f618.webp"
    },
    {
      "id": "079",
      "src": "/identikit/hair/079.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/77aeddae8629.webp"
    },
    {
      "id": "080",
      "src": "/identikit/hair/080.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/cf562b363bd5.webp"
    },
    {
      "id": "081",
      "src": "/identikit/hair/081.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/5ed45c521300.webp"
    },
    {
      "id": "082",
      "src": "/identikit/hair/082.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/30213ee3a9ef.webp"
    },
    {
      "id": "083",
      "src": "/identikit/hair/083.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/605762598aac.webp"
    },
    {
      "id": "084",
      "src": "/identikit/hair/084.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/2663a0f8a5be.webp"
    },
    {
      "id": "085",
      "src": "/identikit/hair/085.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e5099d9c0a2a.webp"
    },
    {
      "id": "086",
      "src": "/identikit/hair/086.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/dab592694ba8.webp"
    },
    {
      "id": "087",
      "src": "/identikit/hair/087.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/b1dd3048a0b1.webp"
    },
    {
      "id": "088",
      "src": "/identikit/hair/088.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/3c855b7866e2.webp"
    },
    {
      "id": "089",
      "src": "/identikit/hair/089.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/536d4db9b3e9.webp"
    },
    {
      "id": "090",
      "src": "/identikit/hair/090.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/3fcb96b3d195.webp"
    },
    {
      "id": "091",
      "src": "/identikit/hair/091.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/7b5170c9227d.webp"
    },
    {
      "id": "092",
      "src": "/identikit/hair/092.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/e071f80da235.webp"
    },
    {
      "id": "093",
      "src": "/identikit/hair/093.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/3010190a08ae.webp"
    },
    {
      "id": "094",
      "src": "/identikit/hair/094.svg",
      "thumbnailSrc": "/identikit-thumbnails/hair/87dd84f41941.webp"
    }
  ],
  "eyebrows": [
    {
      "id": "001",
      "src": "/identikit/eyebrows/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/e4ad2e17facb.webp"
    },
    {
      "id": "002",
      "src": "/identikit/eyebrows/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/9755fbb6caff.webp"
    },
    {
      "id": "003",
      "src": "/identikit/eyebrows/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/9bcb60c351cd.webp"
    },
    {
      "id": "004",
      "src": "/identikit/eyebrows/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/a3d44ccc9d27.webp"
    },
    {
      "id": "005",
      "src": "/identikit/eyebrows/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/00f291e81bc7.webp"
    },
    {
      "id": "006",
      "src": "/identikit/eyebrows/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/c9e5d605a042.webp"
    },
    {
      "id": "007",
      "src": "/identikit/eyebrows/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/336e253b904e.webp"
    },
    {
      "id": "008",
      "src": "/identikit/eyebrows/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/94a5b89aa4ef.webp"
    },
    {
      "id": "009",
      "src": "/identikit/eyebrows/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/a8832fc49505.webp"
    },
    {
      "id": "010",
      "src": "/identikit/eyebrows/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/29b206e79fc7.webp"
    },
    {
      "id": "011",
      "src": "/identikit/eyebrows/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/9322c27ab9d7.webp"
    },
    {
      "id": "012",
      "src": "/identikit/eyebrows/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/9d9bd3485fab.webp"
    },
    {
      "id": "013",
      "src": "/identikit/eyebrows/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/491600b19391.webp"
    },
    {
      "id": "014",
      "src": "/identikit/eyebrows/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/f81da3dff3af.webp"
    },
    {
      "id": "015",
      "src": "/identikit/eyebrows/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/1ab58e9bb828.webp"
    },
    {
      "id": "016",
      "src": "/identikit/eyebrows/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/512b0e4aeb1c.webp"
    },
    {
      "id": "017",
      "src": "/identikit/eyebrows/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/15a2c876f549.webp"
    },
    {
      "id": "018",
      "src": "/identikit/eyebrows/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/2aaf70e285b2.webp"
    },
    {
      "id": "019",
      "src": "/identikit/eyebrows/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/679e7d4225bb.webp"
    },
    {
      "id": "020",
      "src": "/identikit/eyebrows/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/8efd7c28fa99.webp"
    },
    {
      "id": "021",
      "src": "/identikit/eyebrows/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/539629d321c4.webp"
    },
    {
      "id": "022",
      "src": "/identikit/eyebrows/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/3c683a45e86b.webp"
    },
    {
      "id": "023",
      "src": "/identikit/eyebrows/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/001f85e0da0a.webp"
    },
    {
      "id": "024",
      "src": "/identikit/eyebrows/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/080ce8604fae.webp"
    },
    {
      "id": "025",
      "src": "/identikit/eyebrows/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/13ced8f636a0.webp"
    },
    {
      "id": "026",
      "src": "/identikit/eyebrows/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/a11362d4b515.webp"
    },
    {
      "id": "027",
      "src": "/identikit/eyebrows/027.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/a48f15d2176d.webp"
    },
    {
      "id": "028",
      "src": "/identikit/eyebrows/028.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/96a23c969dbf.webp"
    },
    {
      "id": "029",
      "src": "/identikit/eyebrows/029.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/102afba98ca4.webp"
    },
    {
      "id": "030",
      "src": "/identikit/eyebrows/030.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/895b1a47498c.webp"
    },
    {
      "id": "031",
      "src": "/identikit/eyebrows/031.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/76400cb9712d.webp"
    },
    {
      "id": "032",
      "src": "/identikit/eyebrows/032.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/51e7fd5e06e3.webp"
    },
    {
      "id": "033",
      "src": "/identikit/eyebrows/033.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/662e15c305d0.webp"
    },
    {
      "id": "034",
      "src": "/identikit/eyebrows/034.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/c36ac95fa671.webp"
    },
    {
      "id": "035",
      "src": "/identikit/eyebrows/035.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/9c2deef48a2f.webp"
    },
    {
      "id": "036",
      "src": "/identikit/eyebrows/036.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/5f89413b1c2e.webp"
    },
    {
      "id": "037",
      "src": "/identikit/eyebrows/037.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/de5604d57519.webp"
    },
    {
      "id": "038",
      "src": "/identikit/eyebrows/038.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/0c1fb179efb3.webp"
    },
    {
      "id": "039",
      "src": "/identikit/eyebrows/039.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/7bd4ae63277b.webp"
    },
    {
      "id": "040",
      "src": "/identikit/eyebrows/040.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/8c548036ec4b.webp"
    },
    {
      "id": "041",
      "src": "/identikit/eyebrows/041.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/98bcf1243173.webp"
    },
    {
      "id": "042",
      "src": "/identikit/eyebrows/042.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/179cfece1a59.webp"
    },
    {
      "id": "043",
      "src": "/identikit/eyebrows/043.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/c74503053888.webp"
    },
    {
      "id": "044",
      "src": "/identikit/eyebrows/044.svg",
      "thumbnailSrc": "/identikit-thumbnails/eyebrows/2c00e8c859dc.webp"
    }
  ],
  "ears": [
    {
      "id": "001",
      "src": "/identikit/ears/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/393f91b59491.webp"
    },
    {
      "id": "002",
      "src": "/identikit/ears/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/55542405eb46.webp"
    },
    {
      "id": "003",
      "src": "/identikit/ears/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/3d93518e34b6.webp"
    },
    {
      "id": "004",
      "src": "/identikit/ears/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/8fafe8024f7e.webp"
    },
    {
      "id": "005",
      "src": "/identikit/ears/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/9418b2aa0765.webp"
    },
    {
      "id": "006",
      "src": "/identikit/ears/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/ears/d4879a4b5639.webp"
    }
  ],
  "chin": [
    {
      "id": "001",
      "src": "/identikit/chins/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/3733f0636d58.webp"
    },
    {
      "id": "002",
      "src": "/identikit/chins/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/88be415a437e.webp"
    },
    {
      "id": "003",
      "src": "/identikit/chins/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/73749fd9eef4.webp"
    },
    {
      "id": "004",
      "src": "/identikit/chins/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/7fc7a784fe0e.webp"
    },
    {
      "id": "005",
      "src": "/identikit/chins/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/861bb44b8371.webp"
    },
    {
      "id": "006",
      "src": "/identikit/chins/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/6a49d5ed0a7d.webp"
    },
    {
      "id": "007",
      "src": "/identikit/chins/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/0567956a70f8.webp"
    },
    {
      "id": "008",
      "src": "/identikit/chins/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/510c6d2c66a6.webp"
    },
    {
      "id": "009",
      "src": "/identikit/chins/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/3420c13ae989.webp"
    },
    {
      "id": "010",
      "src": "/identikit/chins/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/3755b8bb4e74.webp"
    },
    {
      "id": "011",
      "src": "/identikit/chins/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/6ff563938784.webp"
    },
    {
      "id": "012",
      "src": "/identikit/chins/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/8ed1727eef6e.webp"
    },
    {
      "id": "013",
      "src": "/identikit/chins/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/chins/9abac2a92f54.webp"
    }
  ],
  "facialHair": [],
  "beard": [
    {
      "id": "001",
      "src": "/identikit/beards/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/f493914e30c1.webp"
    },
    {
      "id": "002",
      "src": "/identikit/beards/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/9394a9a4e231.webp"
    },
    {
      "id": "003",
      "src": "/identikit/beards/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/9c0c7c36d677.webp"
    },
    {
      "id": "004",
      "src": "/identikit/beards/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/901f8c848dae.webp"
    },
    {
      "id": "005",
      "src": "/identikit/beards/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/b6b99a86db24.webp"
    },
    {
      "id": "006",
      "src": "/identikit/beards/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/47ab06756be4.webp"
    },
    {
      "id": "007",
      "src": "/identikit/beards/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/65abbfc1e366.webp"
    },
    {
      "id": "008",
      "src": "/identikit/beards/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/68e1d4da2c2a.webp"
    },
    {
      "id": "009",
      "src": "/identikit/beards/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/eb66683a9cad.webp"
    },
    {
      "id": "010",
      "src": "/identikit/beards/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/225ba24e20c7.webp"
    },
    {
      "id": "011",
      "src": "/identikit/beards/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/fde123f0c966.webp"
    },
    {
      "id": "012",
      "src": "/identikit/beards/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/b3bebb79b91e.webp"
    },
    {
      "id": "013",
      "src": "/identikit/beards/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/9cae5896d354.webp"
    },
    {
      "id": "014",
      "src": "/identikit/beards/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/768c438d5413.webp"
    },
    {
      "id": "015",
      "src": "/identikit/beards/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/a63b2a2ec6eb.webp"
    },
    {
      "id": "016",
      "src": "/identikit/beards/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/b86b81547551.webp"
    },
    {
      "id": "017",
      "src": "/identikit/beards/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/70a9afe776c9.webp"
    },
    {
      "id": "018",
      "src": "/identikit/beards/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/bb5a3c6524a7.webp"
    },
    {
      "id": "019",
      "src": "/identikit/beards/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/9d71c610cd8c.webp"
    },
    {
      "id": "020",
      "src": "/identikit/beards/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/bfc28590073f.webp"
    },
    {
      "id": "021",
      "src": "/identikit/beards/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/beards/ae1b7b40efc8.webp"
    }
  ],
  "mustache": [
    {
      "id": "001",
      "src": "/identikit/mustaches/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/d2d470cc30c7.webp"
    },
    {
      "id": "002",
      "src": "/identikit/mustaches/002.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/1a12b17cad42.webp"
    },
    {
      "id": "003",
      "src": "/identikit/mustaches/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/7ec3b369624d.webp"
    },
    {
      "id": "004",
      "src": "/identikit/mustaches/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/3044dff1b980.webp"
    },
    {
      "id": "005",
      "src": "/identikit/mustaches/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/6c04519c8dc4.webp"
    },
    {
      "id": "006",
      "src": "/identikit/mustaches/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/13b7e469bc39.webp"
    },
    {
      "id": "007",
      "src": "/identikit/mustaches/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/40d91a3ff628.webp"
    },
    {
      "id": "008",
      "src": "/identikit/mustaches/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/76b14b93bf91.webp"
    },
    {
      "id": "009",
      "src": "/identikit/mustaches/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/6f379b893e02.webp"
    },
    {
      "id": "010",
      "src": "/identikit/mustaches/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/eab947785ca0.webp"
    },
    {
      "id": "011",
      "src": "/identikit/mustaches/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/d6b3861f615d.webp"
    },
    {
      "id": "012",
      "src": "/identikit/mustaches/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/48723631601b.webp"
    },
    {
      "id": "013",
      "src": "/identikit/mustaches/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/0bc1676b6869.webp"
    },
    {
      "id": "014",
      "src": "/identikit/mustaches/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/bc5720169ed2.webp"
    },
    {
      "id": "015",
      "src": "/identikit/mustaches/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/04842e9f5ed0.webp"
    },
    {
      "id": "016",
      "src": "/identikit/mustaches/016.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/5e67cd94e7c9.webp"
    },
    {
      "id": "017",
      "src": "/identikit/mustaches/017.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/014ebce06373.webp"
    },
    {
      "id": "018",
      "src": "/identikit/mustaches/018.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/0642c870d924.webp"
    },
    {
      "id": "019",
      "src": "/identikit/mustaches/019.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/8895a1744d0b.webp"
    },
    {
      "id": "020",
      "src": "/identikit/mustaches/020.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/9aaf40fdb04e.webp"
    },
    {
      "id": "021",
      "src": "/identikit/mustaches/021.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/97b65cbfd1c9.webp"
    },
    {
      "id": "022",
      "src": "/identikit/mustaches/022.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/c11735b5df82.webp"
    },
    {
      "id": "023",
      "src": "/identikit/mustaches/023.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/68c4eb6f1eb9.webp"
    },
    {
      "id": "024",
      "src": "/identikit/mustaches/024.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/8877526f6a16.webp"
    },
    {
      "id": "025",
      "src": "/identikit/mustaches/025.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/ce20279dbadf.webp"
    },
    {
      "id": "026",
      "src": "/identikit/mustaches/026.svg",
      "thumbnailSrc": "/identikit-thumbnails/mustaches/13a67eee0906.webp"
    }
  ],
  "wrinkles": [],
  "details": [],
  "glasses": [
    {
      "id": "001",
      "src": "/identikit/glasses/001.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/77cdd9e73585.webp"
    },
    {
      "id": "003",
      "src": "/identikit/glasses/003.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/3fe77588c280.webp"
    },
    {
      "id": "004",
      "src": "/identikit/glasses/004.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/fb174fe03213.webp"
    },
    {
      "id": "005",
      "src": "/identikit/glasses/005.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/76a7cd026d07.webp"
    },
    {
      "id": "006",
      "src": "/identikit/glasses/006.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/a3d3445eda34.webp"
    },
    {
      "id": "007",
      "src": "/identikit/glasses/007.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/03a5b28bc6a8.webp"
    },
    {
      "id": "008",
      "src": "/identikit/glasses/008.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/eda3edfc08f0.webp"
    },
    {
      "id": "009",
      "src": "/identikit/glasses/009.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/4a3d6ab0183a.webp"
    },
    {
      "id": "010",
      "src": "/identikit/glasses/010.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/17838f394988.webp"
    },
    {
      "id": "011",
      "src": "/identikit/glasses/011.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/b0a0d7a6b9c3.webp"
    },
    {
      "id": "012",
      "src": "/identikit/glasses/012.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/886e82f5a3a0.webp"
    },
    {
      "id": "013",
      "src": "/identikit/glasses/013.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/3666e7869071.webp"
    },
    {
      "id": "014",
      "src": "/identikit/glasses/014.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/3af6908e3cd2.webp"
    },
    {
      "id": "015",
      "src": "/identikit/glasses/015.svg",
      "thumbnailSrc": "/identikit-thumbnails/glasses/30c8b73c1200.webp"
    }
  ]
};

/** Paint order (bottom to top) unless a part is currently selected. */
export const Z_ORDER: CategoryKey[] = [
  "body",
  "chin",
  "ears",
  "eyes",
  "eyebrows",
  "nose",
  "mouth",
  "hair",
  "facialHair",
  "beard",
  "mustache",
  "wrinkles",
  "details",
  "glasses"
];

/**
 * Default anchor (centre) of each category inside the 900x1200 portrait canvas.
 *
 * The facial anchors are the reference square anchors mapped onto the portrait
 * with `x' = x*0.8 + 50`, `y' = y*0.8 + 214` (see lib/catalog.ts). Saved
 * compositions are migrated with the exact same transform.
 */
export const ANCHORS: Record<CategoryKey, { x: number; y: number }> = {
  "body": {
    "x": 450,
    "y": 950
  },
  "chin": {
    "x": 450,
    "y": 626
  },
  "ears": {
    "x": 450,
    "y": 614
  },
  "eyes": {
    "x": 450,
    "y": 558
  },
  "eyebrows": {
    "x": 450,
    "y": 506
  },
  "nose": {
    "x": 450,
    "y": 630
  },
  "mouth": {
    "x": 450,
    "y": 734
  },
  "hair": {
    "x": 450,
    "y": 410
  },
  "facialHair": {
    "x": 450,
    "y": 766
  },
  "beard": {
    "x": 450,
    "y": 774
  },
  "mustache": {
    "x": 450,
    "y": 702
  },
  "wrinkles": {
    "x": 450,
    "y": 642
  },
  "details": {
    "x": 450,
    "y": 686
  },
  "glasses": {
    "x": 450,
    "y": 562
  }
};

/**
 * Base width in canvas units: each part's alpha-trimmed artwork is stretched to
 * this width preserving aspect ratio. Also its hit-box width.
 *
 * The facial widths are the reference widths scaled by the portrait factor 0.8.
 */
export const BASE_WIDTH: Record<CategoryKey, number> = {
  "body": 800,
  "chin": 336,
  "ears": 416,
  "eyes": 352,
  "eyebrows": 344,
  "nose": 136,
  "mouth": 208,
  "hair": 376,
  "facialHair": 224,
  "beard": 288,
  "mustache": 240,
  "wrinkles": 256,
  "details": 192,
  "glasses": 384
};

export const CATEGORY_NAMES: { ru: Record<string, string>; zh: Record<string, string> } = {
  "ru": {
    "body": "Тело",
    "chin": "Подбородок",
    "eyes": "Глаза",
    "nose": "Нос",
    "mouth": "Рот",
    "hair": "Волосы",
    "eyebrows": "Брови",
    "ears": "Уши",
    "facialHair": "Растительность",
    "beard": "Борода",
    "mustache": "Усы",
    "wrinkles": "Морщины",
    "details": "Детали",
    "glasses": "Очки"
  },
  "zh": {
    "body": "身体",
    "chin": "下巴",
    "eyes": "眼睛",
    "nose": "鼻子",
    "mouth": "嘴巴",
    "hair": "头发",
    "eyebrows": "眉毛",
    "ears": "耳朵",
    "facialHair": "面部毛发",
    "beard": "胡须",
    "mustache": "小胡子",
    "wrinkles": "皱纹",
    "details": "细节",
    "glasses": "眼镜"
  }
};

export const I18N = {
  "en": {
    "file": "File",
    "edit": "Edit",
    "view": "View",
    "help": "Help",
    "save": "Save",
    "features": "Features",
    "details": "Details",
    "category": "Category",
    "noFeatures": "No features available",
    "showGrid": "Show Grid",
    "library": "LIBRARY",
    "adjustments": "ADJUSTMENTS",
    "featureSettings": "FEATURE SETTINGS",
    "featureChoice": "CHOOSE FEATURE",
    "selectHint": "Select a feature to adjust it.",
    "size": "Size",
    "stretchX": "Horizontal stretch",
    "stretchY": "Vertical stretch",
    "positionX": "Position X",
    "positionY": "Position Y",
    "opacity": "Opacity",
    "deleteFeature": "Delete element",
    "deleteAllFeatures": "Delete all elements",
    "clearCanvasShort": "ALL",
    "clearCanvasTitle": "Clear canvas",
    "clearCanvasWindow": "SOORAT — CLEAR CANVAS",
    "clearCanvasWarning": "Delete every element from the canvas? This cannot be undone.",
    "clearCanvasApprove": "CLEAR ALL",
    "clearCanvasCancel": "CANCEL",
    "closeClearCanvas": "Close clear canvas window",
    "ready": "Ready",
    "zoom": "Zoom",
    "grid": "Grid",
    "on": "On",
    "off": "Off",
    "canvas": "Canvas",
    "exit": "Exit editor",
    "featureLibrary": "Feature library",
    "idCard": "ID CARD",
    "idCardWindow": "SOORAT — ID CARD",
    "idCardHint": "Turn the current portrait into a collectible ID card.",
    "idCardDetails": "CARD DETAILS",
    "idCardPreview": "PREVIEW",
    "cardName": "Name",
    "cardNickname": "Display name",
    "cardDob": "Date of birth",
    "cardNumber": "Card number",
    "cardIssued": "Issued",
    "cardTagline": "Tagline",
    "cardExport": "SAVE CARD",
    "cardClose": "CLOSE",
    "cardFictional": "Fictional novelty card",
    "cardNamePlaceholder": "VERA SOLSTICE",
    "cardNicknamePlaceholder": "VEE",
    "cardDobPlaceholder": "01.01.1995",
    "cardNumberPlaceholder": "SW-000-001",
    "cardIssuedPlaceholder": "14.12.2026",
    "cardTaglinePlaceholder": "Professional face in the crowd",
    "cardExpires": "Expires",
    "cardAddress": "Address",
    "cardDescription": "Personal description",
    "cardExtra": "Additional info",
    "cardFictionalId": "FICTIONAL ID — NOT A GOVERNMENT ID",
    "cardAuthority": "Continental ID Authority",
    "cardTitle": "AMERICAN ID",
    "idCardTemplate": "TEMPLATE",
    "templateSoorat": "SOORAT novelty",
    "templateClassic": "American · Classic",
    "templateMinimal": "American · Minimal",
    "templateVintage": "American · Vintage",
    "cardExpiresPlaceholder": "14.12.2036",
    "cardAddressPlaceholder": "1188 SUNSET BLVD, LOS ANGELES, CA",
    "cardDescriptionPlaceholder": "5'10\" · BROWN HAIR · HAZEL EYES",
    "cardExtraPlaceholder": "CLASS D · ORGAN DONOR"
  },
  "ru": {
    "file": "Файл",
    "edit": "Правка",
    "view": "Вид",
    "help": "Справка",
    "save": "Сохранить",
    "features": "Элементы",
    "details": "Детали",
    "category": "Категория",
    "noFeatures": "Нет доступных элементов",
    "showGrid": "Показать сетку",
    "library": "БИБЛИОТЕКА",
    "adjustments": "НАСТРОЙКИ",
    "featureSettings": "НАСТРОЙКИ ЧАСТИ ЛИЦА",
    "featureChoice": "ВЫБОР ЭЛЕМЕНТА",
    "selectHint": "Выберите элемент для настройки.",
    "size": "Размер",
    "stretchX": "Расширение по горизонтали",
    "stretchY": "Расширение по вертикали",
    "positionX": "Позиция X",
    "positionY": "Позиция Y",
    "opacity": "Прозрачность",
    "deleteFeature": "Удалить элемент",
    "deleteAllFeatures": "Удалить все элементы",
    "clearCanvasShort": "ВСЁ",
    "clearCanvasTitle": "Очистить холст",
    "clearCanvasWindow": "SOORAT — ОЧИСТКА ХОЛСТА",
    "clearCanvasWarning": "Удалить все элементы с холста? Это действие нельзя отменить.",
    "clearCanvasApprove": "ОЧИСТИТЬ",
    "clearCanvasCancel": "ОТМЕНА",
    "closeClearCanvas": "Закрыть окно очистки",
    "ready": "Готово",
    "zoom": "Масштаб",
    "grid": "Сетка",
    "on": "Вкл.",
    "off": "Выкл.",
    "canvas": "Холст",
    "exit": "Выйти из редактора",
    "featureLibrary": "Библиотека элементов",
    "idCard": "УДОСТОВЕРЕНИЕ",
    "idCardWindow": "SOORAT — УДОСТОВЕРЕНИЕ",
    "idCardHint": "Превратите текущий портрет в коллекционную карточку.",
    "idCardDetails": "ДАННЫЕ КАРТОЧКИ",
    "idCardPreview": "ПРОСМОТР",
    "cardName": "Имя",
    "cardNickname": "Отображаемое имя",
    "cardDob": "Дата рождения",
    "cardNumber": "Номер карточки",
    "cardIssued": "Выдана",
    "cardTagline": "Подпись",
    "cardExport": "СОХРАНИТЬ",
    "cardClose": "ЗАКРЫТЬ",
    "cardFictional": "Вымышленная сувенирная карточка",
    "cardNamePlaceholder": "ВЕРА СОЛСТИС",
    "cardNicknamePlaceholder": "ВИ",
    "cardDobPlaceholder": "01.01.1995",
    "cardNumberPlaceholder": "SW-000-001",
    "cardIssuedPlaceholder": "14.12.2026",
    "cardTaglinePlaceholder": "Профессиональное лицо из толпы",
    "cardExpires": "Действует до",
    "cardAddress": "Адрес",
    "cardDescription": "Личное описание",
    "cardExtra": "Доп. сведения",
    "cardFictionalId": "ФИКТИВНОЕ УДОСТОВЕРЕНИЕ — НЕ ГОСУДАРСТВЕННЫЙ ДОКУМЕНТ",
    "cardAuthority": "Континентальное бюро ID",
    "cardTitle": "AMERICAN ID",
    "idCardTemplate": "ШАБЛОН",
    "templateSoorat": "SOORAT сувенир",
    "templateClassic": "Америка · Классика",
    "templateMinimal": "Америка · Минимал",
    "templateVintage": "Америка · Винтаж",
    "cardExpiresPlaceholder": "14.12.2036",
    "cardAddressPlaceholder": "1188 SUNSET BLVD, LOS ANGELES, CA",
    "cardDescriptionPlaceholder": "178 СМ · КАШТАНОВЫЕ ВОЛОСЫ · КАРИЕ ГЛАЗА",
    "cardExtraPlaceholder": "КАТЕГОРИЯ D · ДОНОР"
  },
  "zh": {
    "file": "文件",
    "edit": "编辑",
    "view": "视图",
    "help": "帮助",
    "save": "保存",
    "features": "五官",
    "details": "细节",
    "category": "类别",
    "noFeatures": "暂无可用素材",
    "showGrid": "显示网格",
    "library": "素材库",
    "adjustments": "调整",
    "featureSettings": "五官设置",
    "featureChoice": "选择素材",
    "selectHint": "请选择要调整的素材。",
    "size": "大小",
    "stretchX": "水平拉伸",
    "stretchY": "垂直拉伸",
    "positionX": "横向位置",
    "positionY": "纵向位置",
    "opacity": "透明度",
    "deleteFeature": "删除素材",
    "deleteAllFeatures": "删除所有素材",
    "clearCanvasShort": "清空",
    "clearCanvasTitle": "清空画布",
    "clearCanvasWindow": "SOORAT — 清空画布",
    "clearCanvasWarning": "要删除画布上的所有素材吗？此操作无法撤销。",
    "clearCanvasApprove": "全部清空",
    "clearCanvasCancel": "取消",
    "closeClearCanvas": "关闭清空画布窗口",
    "ready": "就绪",
    "zoom": "缩放",
    "grid": "网格",
    "on": "开",
    "off": "关",
    "canvas": "画布",
    "exit": "退出编辑器",
    "featureLibrary": "素材库",
    "idCard": "证件卡",
    "idCardWindow": "SOORAT — 证件卡",
    "idCardHint": "把当前肖像变成一张收藏卡片。",
    "idCardDetails": "卡片信息",
    "idCardPreview": "预览",
    "cardName": "姓名",
    "cardNickname": "显示名",
    "cardDob": "出生日期",
    "cardNumber": "卡号",
    "cardIssued": "签发日期",
    "cardTagline": "个性签名",
    "cardExport": "保存卡片",
    "cardClose": "关闭",
    "cardFictional": "虚构纪念卡",
    "cardNamePlaceholder": "张 三",
    "cardNicknamePlaceholder": "小张",
    "cardDobPlaceholder": "01.01.1995",
    "cardNumberPlaceholder": "SW-000-001",
    "cardIssuedPlaceholder": "14.12.2026",
    "cardTaglinePlaceholder": "人群中的专业面孔",
    "cardExpires": "有效期至",
    "cardAddress": "地址",
    "cardDescription": "个人描述",
    "cardExtra": "附加信息",
    "cardFictionalId": "虚构证件 — 非政府签发证件",
    "cardAuthority": "大陆身份管理局",
    "cardTitle": "AMERICAN ID",
    "idCardTemplate": "模板",
    "templateSoorat": "SOORAT 纪念卡",
    "templateClassic": "美式 · 经典",
    "templateMinimal": "美式 · 极简",
    "templateVintage": "美式 · 复古",
    "cardExpiresPlaceholder": "14.12.2036",
    "cardAddressPlaceholder": "1188 SUNSET BLVD, LOS ANGELES, CA",
    "cardDescriptionPlaceholder": "178 CM · 棕发 · 褐色眼睛",
    "cardExtraPlaceholder": "D 类 · 器官捐献者"
  }
};
