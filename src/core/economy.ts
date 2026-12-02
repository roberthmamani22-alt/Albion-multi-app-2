export type Material = { name: string; amount: number; unitPrice: number; returnable?: boolean };
export type CraftInput = {
  materials: Material[]; outputQuantity: number; outputUnitPrice: number;
  productionBonus: number; stationFee: number; itemValue?: number;
  marketTaxPercent: number; setupFeePercent: number; recipeSilverCost?: number;
};
export type CraftResult = {
  returnRate: number; returnedValue: number; materialCost: number; netMaterialCost: number;
  stationCost: number; saleGross: number; tax: number; setupFee: number;
  profit: number; marginPercent: number; breakEvenPrice: number;
};

/** Albion production return: bonus / (100 + bonus). Bonus is additive LPB, not an RRR %. */
export function returnRateFromBonus(bonusPercent: number): number {
  if (!Number.isFinite(bonusPercent) || bonusPercent < 0) throw new Error('El bonus debe ser un número positivo.');
  return bonusPercent / (100 + bonusPercent);
}
export function calculateCraft(input: CraftInput): CraftResult {
  const rr = returnRateFromBonus(input.productionBonus);
  const materialCost = input.materials.reduce((s,m)=>s + m.amount*m.unitPrice,0);
  const returnedValue = input.materials.reduce((s,m)=>s + (m.returnable === false ? 0 : m.amount*m.unitPrice*rr),0);
  const netMaterialCost = materialCost - returnedValue;
  const stationCost = input.stationFee;
  const saleGross = input.outputQuantity * input.outputUnitPrice;
  const tax = saleGross * input.marketTaxPercent / 100;
  const setupFee = saleGross * input.setupFeePercent / 100;
  const profit = saleGross - tax - setupFee - netMaterialCost - stationCost - (input.recipeSilverCost ?? 0);
  const marginPercent = saleGross > 0 ? profit / saleGross * 100 : 0;
  const breakEvenPrice = input.outputQuantity > 0 ? (netMaterialCost + stationCost + (input.recipeSilverCost ?? 0)) / (input.outputQuantity * (1-(input.marketTaxPercent+input.setupFeePercent)/100)) : 0;
  return {returnRate:rr, returnedValue, materialCost, netMaterialCost, stationCost, saleGross, tax, setupFee, profit, marginPercent, breakEvenPrice};
}
export function calculateRefiningReturn(baseBonus=18, resourceCityBonus=40, focus=false, dailyBonus=0) {
  const bonus = baseBonus + resourceCityBonus + (focus ? 59 : 0) + dailyBonus;
  return {bonus, returnRate:returnRateFromBonus(bonus)};
}
export function calculateTransportProfit(args:{buyPrice:number;sellPrice:number;quantity:number;buyTaxPercent?:number;sellTaxPercent?:number;setupFeePercent?:number;transportCost:number;lossRiskPercent?:number}) {
  const gross = args.sellPrice*args.quantity;
  const buy = args.buyPrice*args.quantity;
  const buyFees = buy*(args.buyTaxPercent??0)/100;
  const sellFees = gross*((args.sellTaxPercent??0)+(args.setupFeePercent??0))/100;
  const riskReserve = gross*(args.lossRiskPercent??0)/100;
  const profit = gross-buy-buyFees-sellFees-args.transportCost-riskReserve;
  return {gross,buy,buyFees,sellFees,riskReserve,profit,roi:buy+buyFees>0?profit/(buy+buyFees)*100:0};
}
export function silver(value:number):string { return `${Math.round(value).toLocaleString('en-US')} silver`; }
