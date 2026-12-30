import {months} from './months.mjs'
export function compare(month,year){
 const rows=Object.entries(months).filter(([key])=>key.endsWith(month)).map(([key,[total,late]])=>({year:key.slice(0,4),total,late,pct:100*late/total}))
 const a=rows.find(row=>row.year===year), b=rows.at(-1)
 if(!a||a===b)throw RangeError('Invalid comparison')
 return {a,b,rows,diff:b.pct-a.pct,change:100*(b.total-a.total)/a.total}
}
