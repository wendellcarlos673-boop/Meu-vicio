import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDaily } from '../src/services/profitability/engine.ts';
const cdiRule={rateType:'CDI',rateValue:120,limitCents:1000000,excessRateValue:100,excessRemunerates:true};
test('consolida rendimento da faixa principal e excedente',()=>{const rows=calculateDaily({baseCents:1100000,from:'2026-12-17',to:'2026-12-17',movements:[],rates:[{date:'2026-12-17',dailyRate:0.001}],rule:cdiRule});assert.equal(rows.length,1);assert.equal(rows[0].earningsCents,1300);});
test('recusa CDI ausente em dia útil',()=>{assert.throws(()=>calculateDaily({baseCents:100000,from:'2026-12-17',to:'2026-12-18',movements:[],rates:[{date:'2026-12-17',dailyRate:0.001}],rule:cdiRule}),/2026-12-18/);});
test('aplica aporte de fim de semana no próximo dia útil',()=>{const rows=calculateDaily({baseCents:100000,from:'2026-12-18',to:'2026-12-21',movements:[{date:'2026-12-19',type:'APORTE',amountCents:50000}],rates:[{date:'2026-12-18',dailyRate:0.001},{date:'2026-12-21',dailyRate:0.001}],rule:{...cdiRule,limitCents:null}});assert.equal(rows.at(-1).balanceCents,150300);});
test('excedente pode ficar sem remuneração',()=>{const rows=calculateDaily({baseCents:1100000,from:'2026-12-17',to:'2026-12-17',movements:[],rates:[{date:'2026-12-17',dailyRate:0.001}],rule:{...cdiRule,excessRemunerates:false}});assert.equal(rows[0].earningsCents,1200);});
test('converte prefixado anual em taxa diária de 252 dias úteis',()=>{const rows=calculateDaily({baseCents:100000,from:'2026-12-17',to:'2026-12-17',movements:[],rates:[],rule:{rateType:'PREFIXADO',rateValue:12,limitCents:null,excessRateValue:null,excessRemunerates:true}});assert.equal(rows[0].earningsCents,45);});
