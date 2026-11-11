// PCM delivery is separate from speech volume: quiet speech must never stop capture.
class CaptureHealth {
 constructor(now=Date.now()){this.started=now;this.lastPacket=null;this.lastSignal=now;}
 receive(pcm,now=Date.now()){this.lastPacket=now;for(let i=0;i<pcm.length;i+=2){if(pcm.readInt16LE(i)!==0){this.lastSignal=now;break;}}}
 check(now=Date.now()){
  if(this.lastPacket===null)return {kind:now-this.started>10000?'stalled':'starting'};
  if(now-this.lastPacket>4000)return {kind:'stalled'};
  if(now-this.lastSignal>=3000)return {kind:'silent'};
  return {kind:'ok'};
 }
}
module.exports={CaptureHealth};
