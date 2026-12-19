export type Movement={date:string;type:'APORTE'|'RETIRADA';amountCents:number};
export type Rate={date:string;dailyRate:number};
export type BandRule={rateType:'CDI'|'PREFIXADO';rateValue:number;limitCents:number|null;excessRateValue:number|null;excessRemunerates:boolean};
export type DayResult={date:string;earningsCents:number;balanceCents:number};
const iso=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse=(s:string)=>new Date(`${s}T12:00:00`);
const business=(s:string)=>{const d=parse(s).getDay();return d!==0&&d!==6;};
export function expectedBusinessDates(from:string,to:string):string[]{const out:string[]=[];for(let d=parse(from);iso(d)<=to;d.setDate(d.getDate()+1)){const s=iso(d);if(business(s))out.push(s);}return out;}
export function calculateDaily(input:{baseCents:number;from:string;to:string;movements:Movement[];rates:Rate[];rule:BandRule}):DayResult[]{
 if(!Number.isSafeInteger(input.baseCents)||input.baseCents<0)throw new Error('Capital inicial inválido.');
 const dates=expectedBusinessDates(input.from,input.to);const rateMap=new Map(input.rates.map(r=>[r.date,r.dailyRate]));
 const missing=input.rule.rateType==='CDI'?dates.filter(d=>!rateMap.has(d)):[];if(missing.length)throw new Error(`Histórico CDI incompleto. Taxas ausentes: ${missing.join(', ')}`);
 const movements=[...input.movements].filter(m=>m.date<=input.to).sort((a,b)=>a.date.localeCompare(b.date));let movementIndex=0;
 let balance=input.baseCents;const rows:DayResult[]=[];
 for(const date of dates){while(movementIndex<movements.length&&movements[movementIndex].date<=date){const m=movements[movementIndex++];if(m.type==='RETIRADA'&&m.amountCents>balance)throw new Error(`Retirada maior que o saldo disponível em ${m.date}.`);balance+=m.type==='APORTE'?m.amountCents:-m.amountCents;}
  const dailyCdi=rateMap.get(date)??0;
  const primaryRate=input.rule.rateType==='CDI'?dailyCdi*input.rule.rateValue/100:Math.pow(1+input.rule.rateValue/100,1/252)-1;
  const primary=input.rule.limitCents==null?balance:Math.min(balance,input.rule.limitCents);const excess=Math.max(0,balance-primary);
  const excessRate=!input.rule.excessRemunerates?0:input.rule.excessRateValue==null?primaryRate:input.rule.rateType==='CDI'?dailyCdi*input.rule.excessRateValue/100:Math.pow(1+input.rule.excessRateValue/100,1/252)-1;
  const earnings=Math.round(primary*primaryRate)+Math.round(excess*excessRate);balance+=earnings;rows.push({date,earningsCents:earnings,balanceCents:balance});
 }
 return rows;
}
