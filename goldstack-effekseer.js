/* v112: combat effects drawn with Effekseer (EffekseerForWebGL, MIT licence, vendor/effekseer-9d90abf/LICENSE).
   The effects are samples from the EffekseerForWebGL project (assets/fx-1/, see assets/fx-1/CREDITS.txt).
   3D mode only. The runtime (~1.4 MB) loads after the loading screen has gone, so it never slows the first start;
   until it is ready, or if WebAssembly or WebGL refuses it, every call here quietly does nothing. */
(function(){
  var BASE='assets/fx-1/';   /* assets/ and vendor/ are cached for a year: put changed files in a new folder name */
  /* name -> [file, base scale]; the game passes its own size factor on top */
  var LIST={ hit:['ToonHit.efkefc',1], blow:['Blow1.efkefc',1], light:['Light.efkefc',1] };
  var MAX_LIVE=14;                      /* never more than this many effects at once (phones) */
  var ctx=null, fx={}, loaded={}, live=[], starting=false, failed=false;

  function start(renderer){
    if(starting||failed) return; starting=true;
    if(typeof WebAssembly!=='object'){ failed=true; return; }
    var s=document.createElement('script'); s.src='vendor/effekseer-9d90abf/effekseer.js'; s.async=true;
    s.onerror=function(){ failed=true; console.warn('Effekseer: runtime script did not load'); };
    s.onload=function(){
      try{
        effekseer.initRuntime('vendor/effekseer-9d90abf/effekseer.wasm',function(){
          try{
            ctx=effekseer.createContext();
            ctx.init(renderer.getContext(),{ instanceMaxCount:1200, squareMaxCount:4000 });
            ctx.setRestorationOfStatesFlag(false);   /* fast path: three.js state is reset after drawing instead */
            Object.keys(LIST).forEach(function(k){
              fx[k]=ctx.loadEffect(BASE+LIST[k][0],LIST[k][1],function(){ loaded[k]=true; },function(m,u){ console.warn('Effekseer: '+m+' '+u); });
            });
          }catch(e){ failed=true; ctx=null; console.warn('Effekseer: start failed',e); }
        },function(){ failed=true; console.warn('Effekseer: WebAssembly runtime failed'); });
      }catch(e){ failed=true; console.warn('Effekseer: start failed',e); }
    };
    document.head.appendChild(s);
  }

  function prune(){ for(var i=live.length-1;i>=0;i--){ if(!live[i].exists) live.splice(i,1); } }

  /* play an effect at a world position; vital effects (ultimate, boss defeat) make room by stopping the oldest */
  function play(name,x,y,z,scale,vital){
    if(!ctx||!loaded[name]) return null;
    prune();
    if(live.length>=MAX_LIVE){ if(!vital) return null; try{ live.shift().stop(); }catch(e){} }
    var h=ctx.play(fx[name],x,y,z); if(!h) return null;
    if(scale&&scale!==1) h.setScale(scale,scale,scale);
    live.push(h); return h;
  }

  /* called every frame right after three.js has drawn the scene */
  function frame(dt,camera,renderer){
    if(!ctx) return;
    ctx.update(dt*60);
    prune(); if(!live.length) return;    /* nothing on screen: skip the draw */
    ctx.setProjectionMatrix(camera.projectionMatrix.elements);
    ctx.setCameraMatrix(camera.matrixWorldInverse.elements);
    ctx.draw();
    renderer.resetState();
  }

  function clear(){ if(ctx) try{ ctx.stopAll(); }catch(e){} live.length=0; }

  window.GK_EFX={ start:start, play:play, frame:frame, clear:clear,
    status:function(){ return { ready:!!ctx, failed:failed, loaded:Object.keys(loaded), live:live.length }; } };
})();
