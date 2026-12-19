export function formatCents(cents:number):string{return (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
export function maskMoney(raw:string):string{return formatCents(Number(raw.replace(/\\D/g,'')||'0'));}
export function parseMoney(value:string):number{return Number(value.replace(/\\D/g,'')||'0');}
