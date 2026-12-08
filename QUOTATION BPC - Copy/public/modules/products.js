import { S } from './state.js';
const NEMA = ['NEMA 1', 'NEMA 12', 'NEMA 3R', 'NEMA 4X'], PBN = ['NEMA 1 ( SCREW TYPE COVER)', 'NEMA 1 ( HINGED TYPE COVER)', 'NEMA 12 ( SCREW TYPE COVER )', 'NEMA 12 ( HINGED TYPE COVER )', 'NEMA 3R ( SCREW TYPE COVER )', 'NEMA 3R ( HINGED TYPE COVER )', 'NEMA 4X ( SCREW TYPE COVER )', 'NEMA 4X ( HINGED TYPE COVER )'];
const VOLTS = ['220V', '230V', '240V', '380V', '400V', '415V', '440V', '460V', '480V', '600V'];
const quotePlateAllowed = name => !/^\s*B\.?\s*I\.?(?=\s|\d|$)/i.test(String(name));
function quoteCableChoices(input) {
  const choices = Engine.workbook.cableChoices(input, S.boot.cfg);
  return {...choices, plate:choices.plate.filter(quotePlateAllowed), availablePlates:choices.availablePlates.filter(quotePlateAllowed),
    finish:choices.finish.filter(finish => Engine.workbook.cableChoices({...input,finish}, S.boot.cfg).plate.some(quotePlateAllowed))};
}
const TYPES = {
  enclosure: { name: 'Enclosure / TTC', def: { kind: 'ENCLOSURE', nema: 'NEMA 12', w: 1100, h: 2000, d: 600, plate: 'G.I. 2.0mm ( ga # 14 )' }, f: [['kind', 'sel', ['ENCLOSURE', 'TTC']], ['nema', 'sel', NEMA], ['w', 'num', 'Width (mm)'], ['h', 'num', 'Height (mm)'], ['d', 'num', 'Depth (mm)'], ['plate', 'plate', 'ENCLOSURE']] },
  pullbox: { name: 'Pull box / Wire gutter', def: { nema: PBN[0], h: 2200, w: 300, d: 250, plate: '', finish: 'POWDER COATED FINISHED' }, f: [['nema', 'sel', PBN], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['d', 'num', 'D (mm)'], ['plate', 'plate', 'PULLBOX', 1], ['finish', 'sel', ['POWDER COATED FINISHED', 'HOT DIPPED GALVANIZED FINISHED']]] },
  specialFab: { name: 'Special fabrication (plate)', def: { plate: 'G.I. 1.5MM (16)', h: 900, w: 60, punches: 3, bends: 15 }, f: [['plate', 'plate', 'SPECIAL'], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['punches', 'num', 'Punching pts'], ['bends', 'num', 'Bending pts']] },
  line: { name: 'Accessory / Breaker line', def: { desc: '', price: 0 }, f: [['desc', 'txt', 'Description / model'], ['price', 'num', 'Net / price w/ VAT (PHP)']] },
  panelboard: { name: 'Panel / ATS / MTS / ECB', def: {...Engine.workbook.defaults(),busbarMethod:'standard',hingeType:'swing'},
    f: [['profile', 'sel', Engine.workbook.PROFILES], ['panelType', 'sel', Engine.workbook.PANEL_TYPES], ['name', 'txt', 'Panel name'], ['rating', 'sel', Engine.PB.map(r => r[0])], ['nema', 'sel', NEMA], ['cubicles', 'num', 'Cubicles'], ['voltage', 'sel', VOLTS], ['build', 'sel', ['', 'ENCLOSURE AND BUSBAR', 'ENCLOSURE, BUSBAR AND LUGS', 'BREAKER, BUSBAR AND LUGS']], ['plate', 'plate', 'PANEL', 1], ['metering', 'chk', 'Metering'], ['ct', 'ct'], ['pilot', 'chk', 'Pilot light'], ['extras', 'num', 'Other accessories (PHP)']] },
  cabletray: { name: 'Cable tray / Wireway / Raceway', def: {...Engine.workbook.cableDefaults(),size:{}}, f: [['component','sel',[]],['product','sel',[]],['shape','sel',[]],['finish','sel',[]],['cover','sel',[]],['plate','sel',[]],['separator','sel',[]],['construction','sel',[]],['w','num','Width (mm)'],['h','num','Height (mm)'],['length','num','Length (mm)'],['hangerWidth','num','Hanger width (mm)'],['hangerHeight','num','Hanger height (mm)'],['stopper','sel',[]],['batchQty','num','Fabrication batch quantity']] },
  breakerBusbar: { name: 'Breaker / Busbar gutter', def: Engine.workbook.gutterDefaults(), f: [['component','sel',[]],['nema','sel',[]],['rating','sel',[]],['ground','sel',[]],['build','sel',[]],['plate','sel',[]],['includeBreaker','chk','Include breaker gutter'],['includeBusbar','chk','Include busbar gutter']] }
};

export { TYPES, quotePlateAllowed, quoteCableChoices };
