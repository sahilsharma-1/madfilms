// Real photographs used across the site. All are from Pexels under the Pexels License (free for commercial
// use, no attribution required; the people shown must not be presented as endorsing MAD or as MAD's team,
// office or clients). Credits are kept here and in the pull request anyway.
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
  // The next four are stored in /public/media/people, cropped to 4:5.
  sales: {
    src: "/media/people/sales.jpg",
    alt: "A person in a blue blazer smiling at a desk",
    page: "https://www.pexels.com/photo/woman-inside-her-office-7580948/",
  },
  order: {
    src: "/media/people/order.jpg",
    alt: "A person in an orange T-shirt looking down at their work",
    page: "https://www.pexels.com/photo/9474025/",
  },
  hr: {
    src: "/media/people/hr.jpg",
    alt: "A person laughing while writing in a notebook at a shared table",
    page: "https://www.pexels.com/photo/4308091/",
  },
  acc: {
    src: "/media/people/acc.jpg",
    alt: "A person in a turban smiling at a laptop by a window",
    page: "https://www.pexels.com/photo/4308091/",
  },
};
