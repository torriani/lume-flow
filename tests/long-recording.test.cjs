const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
test('captura continua após seis minutos e conserva todos os pacotes',()=>{
 const source=fs.readFileSync(require.resolve('../src/main.cjs'),'utf8');
 const handler=source.slice(source.indexOf("ipcMain.on('lume:audio'"),source.indexOf("ipcMain.on('lume:capture-event'"));
 let receive,stops=0,blocks=0;const session={id:'long',state:'recording',seq:0,chunks:[],chunkBytes:0,voiced:0,silence:0,writer:{bytes:0,append(b){this.bytes+=b.length;}}};
 vm.runInNewContext(handler,{ipcMain:{on:(_,fn)=>receive=fn},validSender:()=>true,recorder:{},session,gate:{matches:()=>true},Buffer,enqueue:s=>{blocks++;s.chunks=[];s.chunkBytes=0;},stop:()=>stops++,publish:()=>{},abortError:(_,e)=>{throw e;}});
 for(let seq=0;seq<360;seq++)receive({}, {id:'long',seq,pcm:Buffer.alloc(32000),rms:.02});
 assert.equal(stops,0);assert.equal(session.state,'recording');assert.equal(session.writer.bytes,360*32000);assert.equal(blocks,12);
});
