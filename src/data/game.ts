export const CITIES = ['Bridgewatch','Caerleon','Fort Sterling','Lymhurst','Martlock','Thetford','Brecilien'] as const;
export const REFINING_BONUS_CITY:Record<string,string> = {wood:'Fort Sterling',fiber:'Lymhurst',stone:'Bridgewatch',hide:'Martlock',ore:'Thetford'};
export const RESOURCE_TYPES = [
 {id:'wood',label:'Madera',station:'Lumbermill',city:'Fort Sterling'},
 {id:'fiber',label:'Fibra',station:'Weaver',city:'Lymhurst'},
 {id:'stone',label:'Piedra',station:'Stonemason',city:'Bridgewatch'},
 {id:'hide',label:'Piel',station:'Tanner',city:'Martlock'},
 {id:'ore',label:'Mineral',station:'Smelter',city:'Thetford'}
];
// Seed examples only. Full recipes/items should be imported from versioned game-data files, not guessed.
export const SAMPLE_ITEMS = [
 {id:'T4_BAG',name:'Adept’s Bag',category:'Bag'},
 {id:'T4_CAPE',name:'Adept’s Cape',category:'Cape'},
 {id:'T4_2H_BOW',name:'Adept’s Bow',category:'Weapon'}
];
