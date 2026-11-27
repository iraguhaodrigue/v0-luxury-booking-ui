// All website photos in one place. To use your own photo, replace `src`
// with your image link (or a file in /public, e.g. '/photos/huye.jpg').
// Unsplash photos are free to use under the Unsplash License.

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg`

export type SitePhoto = {
  src: string
  alt: string
  /** Shown as a small caption: where the photo was taken and who took it */
  credit: string
  /** Which part of the photo to keep in view when it is cropped */
  focus?: string
}

export const HERO_PHOTO: SitePhoto = {
  src: unsplash('1511283878565-0833bf39de9d'),
  alt: 'Misty sunrise over tree-covered hills near Kigali',
  credit: 'Sunrise in Kigali. Photo: Maxime Niyomwungeri, Unsplash',
  focus: '50% 40%',
}

export const DESTINATION_PHOTOS: Record<string, SitePhoto> = {
  Kigali: {
    src: unsplash('1687986261123-b17f08f2796c'),
    alt: 'Kigali city skyline at sunset',
    credit: 'Kigali at sunset. Photo: Jean Claude Akarikumutima, Unsplash',
    focus: '50% 45%',
  },
  Musanze: {
    src: unsplash('1692019007242-36158877ec96'),
    alt: 'A woman walking through green terraced fields near Musanze',
    credit: 'Fields near Musanze (Ruhengeri). Photo: Mad Knoxx Deluxe, Unsplash',
    focus: '50% 55%',
  },
  // Replace with a photo taken in Rubavu when you have one
  Rubavu: {
    src: unsplash('1756245994882-cf32d49fde5a'),
    alt: 'Thatched cottages on a hill above Lake Kivu',
    credit: 'Lake Kivu, seen from Kibuye. Photo: Tamrat Touloumon, Unsplash',
    focus: '50% 50%',
  },
  // Replace with a photo taken in Huye when you have one
  Huye: {
    src: unsplash('1489640818597-89b1edc97db5'),
    alt: 'A road winding through Nyungwe Forest',
    credit: 'The road to Nyungwe Forest. Photo: Faustin T, Unsplash',
    focus: '50% 60%',
  },
}
