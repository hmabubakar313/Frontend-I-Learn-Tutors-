export const britishEnglish = {
  analyse: 'analyse',
  personalised: 'personalised',
  recognised: 'recognised',
  organised: 'organised',
  colour: 'colour',
  favourite: 'favourite',
  centre: 'centre',
  licence: 'licence',
  practice: 'practice',
  realise: 'realise',
  specialise: 'specialise',
  standardise: 'standardise',
  summarise: 'summarise',
  utilise: 'utilise'
};

export const convertToUKStandards = (text) => {
  if (!text || typeof text !== 'string') return text;
  
  let converted = text;
  for (const [american, british] of Object.entries(britishEnglish)) {
    // Convert American to British spellings
    const americanRegex = new RegExp(american.replace(/ise$/, 'ize'), 'gi');
    converted = converted.replace(americanRegex, british);
  }
  
  return converted;
};

export default britishEnglish;
