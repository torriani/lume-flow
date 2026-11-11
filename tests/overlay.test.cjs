const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');
test('Fn mostra somente ondas; Fn + Espaço libera cancelar e concluir',()=>{
 const nodes={stop:{},cancel:{},'capture-warning':{}};const wave=Array.from({length:10},()=>({style:{}}));let update;const calls=[];
 const document={getElementById:id=>nodes[id],body:{dataset:{}},querySelector:()=>({setAttribute(){}}),querySelectorAll:()=>wave};
 vm.runInNewContext(fs.readFileSync(require.resolve('../ui/overlay.js'),'utf8'),{document,window:{lume:{call:op=>calls.push(op),onState:fn=>update=fn}}});
 for(const status of ['starting','recording']){update({status,locked:false,level:.02});assert.equal(nodes.stop.hidden,true);assert.equal(nodes.cancel.hidden,true);update({status,locked:true,level:.02});assert.equal(nodes.stop.hidden,false);assert.equal(nodes.cancel.hidden,false);}
 update({status:'recording',locked:false,level:.001});assert.ok(parseFloat(wave[2].style.height)>6,'voz baixa deve mover as ondas visivelmente');
 nodes.stop.onclick();nodes.cancel.onclick();assert.deepEqual(calls,['overlay-stop','overlay-cancel']);
 update({status:'processing',locked:true});assert.equal(nodes.stop.hidden,true);assert.equal(nodes.cancel.hidden,true);assert.ok(wave.every(x=>!x.style.height.includes('NaN')));
});
