export const AMERICAS_API = 'https://west.albion-online-data.com/api/v2';
export type MarketPrice = { item_id:string; city:string; quality:number; sell_price_min:number; sell_price_min_date:string; buy_price_max:number; buy_price_max_date:string };
export async function fetchPrices(itemIds:string[], cities:string[], signal?:AbortSignal):Promise<MarketPrice[]> {
  if (!itemIds.length) return [];
  const ids = [...new Set(itemIds)].join(',');
  const locations = [...new Set(cities)].join(',');
  const url = `${AMERICAS_API}/stats/prices/${encodeURIComponent(ids)}?locations=${encodeURIComponent(locations)}&qualities=1`;
  const response = await fetch(url,{signal,headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error(response.status===429?'Límite de consultas alcanzado. Espera un momento.':`Error de mercado: ${response.status}`);
  return await response.json() as MarketPrice[];
}
export function isStale(date:string, maxAgeHours=24):boolean { if(!date) return true; return Date.now()-new Date(date).getTime()>maxAgeHours*3600000; }
