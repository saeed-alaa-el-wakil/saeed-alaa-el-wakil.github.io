/* ألعاب سعيد علاء الوكيل — يعمل من غير إنترنت بعد أول تحميل */
var CACHE="saeed-games-v1", AUDIO="saeed-quran-v1", FONTS="saeed-fonts-v1";
var SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
var SURAH_AUDIO=["https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/001.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/078.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/079.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/080.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/081.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/082.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/083.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/084.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/085.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/086.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/087.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/088.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/089.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/090.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/091.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/092.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/093.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/094.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/095.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/096.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/097.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/098.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/099.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/100.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/101.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/102.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/103.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/104.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/105.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/106.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/107.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/108.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/109.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/110.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/111.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/112.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/113.mp3", "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/114.mp3"];
var FONT_CSS="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;600;700;800&display=swap";
function ranged(response,range){
  var m=/bytes=(\d*)-(\d*)/.exec(range); if(!m) return Promise.resolve(response);
  return response.clone().arrayBuffer().then(function(buf){
    var total=buf.byteLength,start,end;
    if(m[1]===""){start=Math.max(0,total-parseInt(m[2],10));end=total-1;}
    else{start=parseInt(m[1],10);end=m[2]===""?total-1:parseInt(m[2],10);}
    if(isNaN(start)||isNaN(end)||start<0||end<start||start>=total)
      return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+total}});
    if(end>=total)end=total-1;
    return new Response(buf.slice(start,end+1),{status:206,headers:{"Content-Type":"audio/mpeg","Content-Length":String(end-start+1),"Content-Range":"bytes "+start+"-"+end+"/"+total,"Accept-Ranges":"bytes"}});
  });
}
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);})
    .then(function(){return caches.open(AUDIO);})
    .then(function(c){return Promise.all(SURAH_AUDIO.map(function(u){return c.add(u).catch(function(){});}));})
    .then(function(){return caches.open(FONTS);})
    .then(function(c){return c.add(FONT_CSS).catch(function(){});})
    .then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){if([CACHE,AUDIO,FONTS].indexOf(k)<0)return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var req=e.request; if(req.method!=="GET")return;
  var url; try{url=new URL(req.url);}catch(err){return;}
  var isAudio=url.hostname==="download.quranicaudio.com"||url.hostname==="everyayah.com";
  var isFont=url.hostname==="fonts.googleapis.com"||url.hostname==="fonts.gstatic.com";
  if(isAudio){
    e.respondWith(caches.open(AUDIO).then(function(c){
      return c.match(req.url).then(function(hit){
        if(hit) return req.headers.get("range")?ranged(hit,req.headers.get("range")):hit;
        return fetch(req.url).then(function(res){
          if(res.ok){var copy=res.clone();c.put(req.url,copy);}
          return req.headers.get("range")?ranged(res,req.headers.get("range")):res;
        });
      });
    })); return;
  }
  if(isFont){
    e.respondWith(caches.open(FONTS).then(function(c){
      return c.match(req).then(function(hit){
        if(hit)return hit;
        return fetch(req).then(function(res){if(res.ok||res.type==="opaque")c.put(req,res.clone());return res;});
      });
    })); return;
  }
  if(url.origin===self.location.origin){
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){
      var net=fetch(req).then(function(res){
        if(res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});}
        return res;
      }).catch(function(){return hit;});
      return hit||net;
    }));
  }
});
