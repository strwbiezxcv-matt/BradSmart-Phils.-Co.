// Preserve the independently recalculated fixtures from the previous workbook.
// The August workbook changes BRADSMART E58 from E56/0.75 to E56/0.70.
const previousWorkbookHash = '72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf';
const augustWorkbookHash = '7f3ca2801912dd4bf7f3361df1ed8c3ef2e5200db346f371ab49756e21889b99';

const correctedSelling = previous => previous * 0.75 / 0.70;
const roundedSelling = selling => Math.ceil(Number((selling / 5).toPrecision(15))) * 5;

function panelPriceReference(input, oracle) {
  if ((input.profile || 'BRADSMART') !== 'BRADSMART') return oracle;
  const selling = correctedSelling(oracle.selling);
  return { ...oracle, selling, price: roundedSelling(selling) };
}

function panelCellReference(input, values) {
  if ((input.profile || 'BRADSMART') !== 'BRADSMART') return values;
  const result = { ...values };
  for (const cell of ['BRADSMART!E58', 'BRADSMART!E59']) {
    if (typeof values[cell] === 'number') result[cell] = correctedSelling(values[cell]);
  }
  if (typeof result['BRADSMART!E58'] === 'number' && typeof values['BRADSMART!E57'] === 'number') {
    result['BRADSMART!E57'] += result['BRADSMART!E58'] - values['BRADSMART!E58'];
  }
  if (typeof result['BRADSMART!E59'] === 'number' && Object.hasOwn(values, 'BRADSMART!L12')) {
    result['BRADSMART!L12'] = roundedSelling(result['BRADSMART!E59']);
  }
  return result;
}

module.exports = { previousWorkbookHash, augustWorkbookHash, panelPriceReference, panelCellReference };
