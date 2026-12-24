// Real photographs used across the site. All four are from Pexels under the Pexels License
// (free for commercial use, no attribution required; the people shown must not be presented as
// endorsing MAD or as MAD's team or clients). Credits are kept here and in the pull request anyway.
//
// To swap a photo: save your own file as /public/media/people/<key>.jpg and set `src` to that path.
// Nothing else needs to change.
const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

export const PHOTOS = {
  shoot: {
    src: px(8355407),
    alt: "A camera operator filming two people reviewing papers in an office",
    credit: "Henri Mathieu-Saint-Laurent, Pexels",
    page: "https://www.pexels.com/photo/person-taking-a-video-of-men-holding-papers-8355407/",
  },
  meeting: {
    src: px(7581119),
    alt: "Four colleagues in an office looking over a folder together",
    credit: "RDNE Stock project, Pexels",
    page: "https://www.pexels.com/photo/man-pointing-on-a-red-folder-7581119/",
  },
  session: {
    src: px(7581114),
    alt: "Colleagues in an office meeting, one standing in front of the group",
    credit: "RDNE Stock project, Pexels",
    page: "https://www.pexels.com/photo/man-in-black-long-sleeve-shirt-standing-in-front-of-his-colleagues-7581114/",
  },
  factory: {
    src: px(29988954),
    alt: "A worker in a hard hat and ear defenders standing inside a factory hall",
    credit: "Cemrecan Yurtman, Pexels",
    page: "https://www.pexels.com/photo/industrial-worker-in-safety-gear-at-factory-29988954/",
  },
};
