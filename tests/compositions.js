/**
 * What must be recognisable in each picture, sampled from the finished pixels.
 *
 * These exist because a sketch can run without errors and still be wrong: fills too
 * faint to see, a "dark" building that comes out pale, or a house bent out of place.
 * Boxes are [x, y, width, height] in sketch coordinates. Keep the thresholds loose:
 * they should catch a missing element, not a change of taste.
 */
const dark = (limit) => (c) => c.luma < limit;
const green = (c) => c.g > c.r + 8 && c.g > c.b + 8;
const blue = (c) => c.b > c.r + 15;
const warm = (c) => c.r > c.b + 25;

export const COMPOSITIONS = {
  'golden-hour-oak': [
    { what: 'golden light around the sun', box: [980, 155, 80, 80], is: (c) => c.r > c.b + 45 },
    { what: 'a leafy oak canopy', box: [745, 375, 70, 60], is: (c) => green(c) && c.luma < 165 },
    { what: 'a solid trunk', box: [778, 490, 8, 25], is: dark(120) },
    { what: 'a green hillside', box: [200, 600, 200, 60], is: green },
  ],
  'idyllic-landscape': [
    { what: 'an upright ochre house', box: [670, 530, 15, 100], is: (c) => warm(c) && c.r > c.g },
    { what: 'a terracotta roof', box: [735, 480, 50, 30], is: (c) => c.r > c.g + 30 },
    { what: 'a blue river', box: [430, 600, 90, 60], is: blue },
    { what: 'an upright tree trunk', box: [96, 560, 10, 25], is: dark(130) },
  ],
  'rainy-evening-street': [
    { what: 'a dusk sky', box: [300, 20, 600, 60], is: (c) => c.luma < 140 && c.b > c.r },
    { what: 'a dark building on the left', box: [100, 180, 30, 30], is: dark(90) },
    { what: 'a dark focal building', box: [590, 190, 15, 40], is: dark(90) },
    { what: 'a glowing shop window', box: [470, 425, 70, 50], is: (c) => c.luma > 140 && warm(c) },
    { what: 'wet, dark pavement', box: [950, 700, 150, 100], is: dark(120) },
  ],
  'scenic-landscape': [
    { what: 'a cream house wall', box: [300, 560, 15, 80], is: (c) => c.luma > 170 },
    { what: 'a terracotta roof', box: [350, 510, 60, 25], is: (c) => c.r > c.g + 40 },
    { what: 'a blue river', box: [770, 640, 50, 60], is: blue },
    { what: 'a green pasture', box: [1050, 780, 200, 60], is: green },
  ],
};
