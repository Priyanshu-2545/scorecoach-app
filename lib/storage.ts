export type Snapshot = {date:number,index:number}
export const key='scorecoach.history.v1'

export function decode(raw:string|null):Snapshot[] {
  const rows:unknown=JSON.parse(raw??'[]')
  if (!Array.isArray(rows)) throw Error()
  return rows.slice(0,6).map(({date,index})=>{
    if (!Number.isInteger(index)||index<0||index>100||
        !Number.isInteger(date)||date<0||date>8.64e15) throw Error()
    return {date,index}
  })
}

export function prepend(rows:Snapshot[],index:number) {
  return [{date:Date.now(),index},...rows].slice(0,6)
}
