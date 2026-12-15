// cases.js — the six cases of the Twin Atelier, in campaign order.
// Each difference: where it hides (painting space), how wide a fair click is,
// what kind of forgery it is, and the line the found-log reads aloud.
import { drawGreenhouse } from './scenes-greenhouse.js';
import { drawMarket } from './scenes-market.js';
import { drawObservatory } from './scenes-observatory.js';
import { drawTeaRoom } from './scenes-tearoom.js';
import { drawClockmaker } from './scenes-clockmaker.js';
import { drawGallery } from './scenes-gallery.js';

const d = (x, y, r, kind, label) => ({ x, y, r, kind, label });

export const CASES = [
  {
    id: 'greenhouse', title: 'Sunlit Greenhouse', sub: 'Case I · a gentle first forgery',
    draw: drawGreenhouse, seconds: 240,
    diffs: [
      d(280, 80, 46, 'missing', 'a bunting flag was painted out'),
      d(498, 104, 48, 'number', 'the chalk sign now reads No. 9'),
      d(144, 206, 44, 'count', 'one sunflower bloom is gone'),
      d(224, 294, 50, 'missing', 'the monstera lost its tallest leaf'),
      d(116, 404, 52, 'colour', 'the watering can was repainted vermilion'),
      d(498, 306, 46, 'colour', "the cat's collar turned cobalt"),
      d(214, 138, 48, 'added', 'a butterfly was added over the hose'),
    ],
  },
  {
    id: 'market', title: 'Noon Fish Market', sub: 'Case II · salt, stripes and gulls',
    draw: drawMarket, seconds: 270,
    diffs: [
      d(122, 124, 58, 'pattern', 'the left awning changed its stripes'),
      d(438, 152, 50, 'number', 'the price sign jumped from 12 to 21'),
      d(452, 104, 48, 'missing', 'a gull vanished from the harbour sky'),
      d(208, 374, 46, 'count', 'the front crate holds one fish fewer'),
      d(308, 184, 48, 'colour', "the boat's sail turned cobalt"),
      d(340, 284, 44, 'missing', 'the brass scale-weight is missing'),
      d(505, 398, 54, 'added', 'a barrel appeared where the rope lay'),
      d(122, 204, 48, 'colour', "the fishmonger's hat turned pink"),
    ],
  },
  {
    id: 'observatory', title: 'Alpine Observatory', sub: 'Case III · brass, stars and snow',
    draw: drawObservatory, seconds: 300,
    diffs: [
      d(322, 92, 42, 'mirrored', 'the crescent moon was mirrored'),
      d(266, 140, 44, 'missing', 'the summit flag was painted out'),
      d(96, 128, 46, 'missing', 'a star was erased from the chart of Lyra'),
      d(470, 92, 50, 'number', 'the wall clock tells a forged hour'),
      d(480, 173, 40, 'missing', 'a cobalt book left the shelf'),
      d(238, 354, 52, 'colour', 'the telescope tube turned cobalt'),
      d(126, 306, 42, 'count', 'the orrery lost a planet'),
      d(164, 330, 42, 'colour', 'the cocoa mug turned teal'),
      d(389, 380, 46, 'pattern', 'the scarf changed its stripes'),
    ],
  },
  {
    id: 'tearoom', title: 'Botanical Tea Room', sub: 'Case IV · roses and rosehip tea',
    draw: drawTeaRoom, seconds: 300,
    diffs: [
      d(168, 52, 42, 'pattern', 'a wallpaper medallion turned cobalt'),
      d(474, 100, 50, 'missing', 'a hanging plant vanished from its hook'),
      d(150, 196, 56, 'number', 'the menu price crept from 5 to 8'),
      d(420, 196, 50, 'number', 'the tea-room clock runs forged time'),
      d(182, 288, 44, 'count', 'two cherries left the cake'),
      d(292, 330, 56, 'colour', 'the hero teapot turned teal'),
      d(196, 392, 44, 'pattern', 'a striped cup became spotted'),
      d(52, 373, 44, 'colour', 'the left cushion turned cobalt'),
      d(366, 414, 40, 'added', 'an extra sugar cube appeared'),
    ],
  },
  {
    id: 'clockmaker', title: "The Clockmaker's Bench", sub: 'Case V · ten small lies in brass',
    draw: drawClockmaker, seconds: 330,
    diffs: [
      d(77, 188, 52, 'mirrored', 'the blueprint arrow points the wrong way'),
      d(268, 112, 56, 'rotated', 'the great gear was turned on its axle'),
      d(512, 104, 46, 'number', 'a pocket watch tells a forged hour'),
      d(496, 228, 42, 'added', 'a cuckoo appeared in the clock door'),
      d(348, 240, 44, 'missing', 'the brass key left its hook'),
      d(125, 224, 48, 'colour', 'the lamp shade turned cobalt'),
      d(404, 410, 44, 'count', 'two screws left the tray'),
      d(104, 396, 48, 'colour', 'the screwdriver handle turned cobalt'),
      d(507, 382, 48, 'moved', 'the hourglass sand sits in the wrong bulb'),
      d(160, 306, 42, 'colour', 'the bench mug turned teal'),
    ],
  },
  {
    id: 'gallery', title: 'Grand Gallery Finale', sub: 'Case VI · every earlier case, forged again',
    draw: drawGallery, seconds: 360,
    diffs: [
      d(356, 34, 46, 'added', 'a cloud drifted into the skylight'),
      d(280, 424, 52, 'colour', 'the rug diamond turned cobalt'),
      d(62, 122, 42, 'missing', "the greenhouse painting lost its sun"),
      d(218, 125, 48, 'pattern', 'the market painting changed its awning'),
      d(348, 182, 48, 'colour', 'the observatory telescope turned cobalt'),
      d(478, 178, 48, 'colour', 'the tea-room teapot turned teal'),
      d(280, 275, 52, 'number', 'the hall plaque reads IV, not VI'),
      d(112, 214, 42, 'colour', "the statue's orb turned vermilion"),
      d(280, 364, 52, 'colour', 'the bench cushion turned pink'),
      d(361, 356, 48, 'colour', 'one barrier rope turned cobalt'),
      d(410, 422, 46, 'colour', 'the palm pot turned cobalt'),
      d(222, 321, 42, 'colour', "a visitor's hat turned pink"),
    ],
  },
];

export const DIFFICULTIES = [
  { id: 'apprentice', name: 'Apprentice', timeMul: 1.35, hints: 4, penalty: 4, blurb: 'long bell · 4 hints' },
  { id: 'journeyman', name: 'Journeyman', timeMul: 1.0, hints: 3, penalty: 6, blurb: 'true bell · 3 hints' },
  { id: 'master', name: 'Master Restorer', timeMul: 0.72, hints: 2, penalty: 10, blurb: 'short bell · 2 hints' },
];
