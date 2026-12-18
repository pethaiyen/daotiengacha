export type Rarity='C'|'R'|'SR'|'SSR'|'UR'|'GR'; export type Card={id:string;src:string;name:string;rarity:Rarity;description:string;category:string;weight?:number};
export const RARITY_ORDER:Record<Rarity,number>={C:0,R:1,SR:2,SSR:3,UR:4,GR:5};
