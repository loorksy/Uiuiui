// Timestamp-based motion keeps the same cadence on 60 Hz and high-refresh screens.
const turn=Math.PI*2;
const shortest=angle=>((angle+Math.PI)%turn+turn)%turn-Math.PI;
export function createDockMotion(duration=760){
 let angle=0,from=0,to=0,target=null,started=0;
 return (next,now,reduced=false)=>{
  if(target===null||reduced){angle=from=to=next;target=next;started=now;return {angle,settled:true};}
  if(next!==target){from=angle;to=angle+shortest(next-angle);target=next;started=now;}
  const t=Math.max(0,Math.min(1,(now-started)/duration));
  const eased=t*t*t*(t*(t*6-15)+10);
  angle=from+(to-from)*eased;
  return {angle,settled:t===1};
 };
}
export function createReadingClock(duration=6000){
 let elapsed=0,last=null,wasReading=false;
 const tick=(now,reading)=>{
  if(reading&&wasReading&&last!==null)elapsed+=Math.max(0,now-last);
  last=now;wasReading=reading;
  return Math.min(1,elapsed/duration);
 };
 tick.reset=()=>{elapsed=0;last=null;wasReading=false;};
 return tick;
}
