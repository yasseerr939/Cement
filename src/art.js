/* All illustrations are original pixel geometry; no external resources. */
const PALETTES={
 morocco:{sky:['#314d63','#8a7070','#e4ae83'],far:'#4a666a',wall:'#dfc2a0',shade:'#b18a6b',roof:'#a25c45',light:'#f2d18a',ground:'#8e7770',water:'#395b6c',accent:'#3e847e'},
 spain:{sky:['#355c7d','#6d9fac','#eccb9c'],far:'#607b81',wall:'#e3c9ac',shade:'#b49a7e',roof:'#a95142',light:'#ffe0a2',ground:'#a1988b',water:'#477b91',accent:'#5b889d'},
 usa:{sky:['#314655','#607b83','#d6ae88'],far:'#435967',wall:'#c0b5a3',shade:'#827d79',roof:'#454e57',light:'#f3cc82',ground:'#777d79',water:'#375b6c',accent:'#a45f3d'},
 japan:{sky:['#292e50','#6a647e','#b18a99'],far:'#454960',wall:'#b1b8c5',shade:'#7b8396',roof:'#414c60',light:'#f2d698',ground:'#6c727f',water:'#405773',accent:'#56b9b8'},
 brazil:{sky:['#3b6a78','#7ba39b','#e2c9a1'],far:'#4e7778',wall:'#bc795f',shade:'#8d574e',roof:'#6b4c42',light:'#f7d391',ground:'#927e6f',water:'#4f8290',accent:'#527f7b'}
};
const rpx=(ctx,x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
function poly(ctx,points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y)));ctx.closePath();ctx.fill()}
function palette(m){return PALETTES[C[m]?.theme]||PALETTES.morocco}
function darken(hex,k=.75){const n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(v*k).toString(16).padStart(2,'0')).join('')}
function building(ctx,x,y,w,h,p,kind='office',seed=0,crisis=false){
 const shadow=darken(p.shade,.72),top=kind==='tower'?'#54747c':p.roof,wall=kind==='tower'?'#42616b':p.wall;
 rpx(ctx,x+5,y-3,w+5,5,shadow);rpx(ctx,x,y-h,w,h,wall);poly(ctx,[[x+w,y-h],[x+w+8,y-h-5],[x+w+8,y-5],[x+w,y]],p.shade);poly(ctx,[[x,y-h],[x+8,y-h-5],[x+w+8,y-h-5],[x+w,y-h]],top);
 rpx(ctx,x,y-h,w,2,p.light);rpx(ctx,x,y-2,w,2,shadow);
 if(kind==='house'||kind==='shop'){for(let yy=y-h+5;yy<y-16;yy+=9)for(let xx=x+3+(yy%2)*4;xx<x+w-5;xx+=13){rpx(ctx,xx,yy,7,1,p.shade);rpx(ctx,xx+7,yy+1,1,2,p.shade)}rpx(ctx,x,y-h,w,1,p.light)}
 if(kind==='warehouse'||kind==='shed'||kind==='factory'){for(let xx=x+4;xx<x+w-3;xx+=7)rpx(ctx,xx,y-h+3,1,Math.max(3,h-23),p.shade);for(let xx=x+5;xx<x+w-3;xx+=18)rpx(ctx,xx,y-h+2,1,Math.max(3,h-4),p.light)}
 if(kind==='tower'){for(let xx=x+3;xx<x+w-2;xx+=9)rpx(ctx,xx,y-h+2,1,h-5,'#87a2ac50');rpx(ctx,x+1,y-h+1,2,h-2,'#83adbb');}
 if(kind==='shed'||kind==='warehouse'||kind==='factory'){
  for(let i=6;i<w-10;i+=16){rpx(ctx,x+i,y-h+7,11,7,'#35535e');rpx(ctx,x+i+1,y-h+8,9,2,crisis?'#8f5651':p.light)}
  for(let i=5;i<w-6;i+=25){rpx(ctx,x+i,y-17,16,17,'#35464d');for(let z=0;z<16;z+=4)rpx(ctx,x+i,y-17+z,16,1,'#76878b')}
  if(kind==='factory'){for(let i=8;i<w-8;i+=24){rpx(ctx,x+i,y-h-15,5,14,'#5d686d');rpx(ctx,x+i-1,y-h-16,7,2,'#9b9e91')}}
 }else{
  let gap=kind==='tower'?9:14,wh=kind==='tower'?5:7;
  for(let yy=y-h+8;yy<y-8;yy+=gap)for(let xx=x+5;xx<x+w-wh-2;xx+=gap){rpx(ctx,xx,yy,wh,kind==='tower'?5:8,'#2d4b58');if((xx+yy+seed)%4!==0&&!crisis)rpx(ctx,xx+1,yy+1,wh-2,kind==='tower'?3:5,(xx+yy+seed)%7===0?p.light:'#96bac0');}
  if(kind!=='tower'){rpx(ctx,x+w/2-5,y-12,10,12,'#40535b');rpx(ctx,x+w/2-6,y-13,12,2,p.shade)}
  if(kind==='shop'){rpx(ctx,x+2,y-17,w-4,4,p.accent);for(let i=3;i<w-3;i+=8)rpx(ctx,x+i,y-17,3,4,p.light)}
  if(kind==='tower'){rpx(ctx,x+3,y-h+4,w-6,1,p.light);rpx(ctx,x+Math.floor(w/2),y-h-12,1,12,'#bec9c3');rpx(ctx,x+Math.floor(w/2)-1,y-h-13,3,2,p.light)}
 }
}
function container(ctx,x,y,color){rpx(ctx,x,y,17,8,color);rpx(ctx,x,y,17,1,'#d4c6a755');for(let k=3;k<17;k+=4)rpx(ctx,x+k,y+1,1,6,'#00000035')}
function crane(ctx,x,y,p){rpx(ctx,x,y-38,3,38,'#aa8b50');rpx(ctx,x-11,y-39,46,3,'#d6b568');for(let k=0;k<32;k+=7)rpx(ctx,x+k,y-35,3,1,'#a78448');rpx(ctx,x+28,y-35,1,23,'#d6b568');rpx(ctx,x+25,y-12,7,3,'#d6b568')}
function solar(ctx,x,y,n){for(let i=0;i<n;i++){let xx=x+i*15;poly(ctx,[[xx,y],[xx+4,y-8],[xx+17,y-8],[xx+13,y]],'#355b75');for(let k=4;k<15;k+=4)rpx(ctx,xx+k,y-7,1,6,'#739cae');rpx(ctx,xx+6,y,1,3,'#52646b')}}
function truck(ctx,x,y,c){rpx(ctx,x,y,19,7,c);rpx(ctx,x+19,y+2,7,5,'#c4c6b8');rpx(ctx,x+20,y+2,4,3,'#405d69');rpx(ctx,x+2,y+7,4,3,'#1b2a34');rpx(ctx,x+20,y+7,4,3,'#1b2a34');rpx(ctx,x+3,y+8,2,1,'#879697')}
function scene(canvas,m,t=0,time=0,crisis=false,damage=false){
 if(!canvas)return;let ctx=canvas.getContext('2d');const w=canvas.width,h=canvas.height,p=palette(m),theme=C[m]?.theme||'morocco';ctx.imageSmoothingEnabled=false;
 ctx.save();ctx.scale(w/360,h/154);let sky=crisis?['#39434d','#685c5f','#c18470']:p.sky;let mix=(a,b,f)=>{let aa=parseInt(a.slice(1),16),bb=parseInt(b.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((aa>>k)&255)*(1-f)+((bb>>k)&255)*f).toString(16).padStart(2,'0')).join('')};for(let yy=0;yy<154;yy+=5){let v=Math.min(1,yy/112),i=v<.6?0:1,f=i===0?v/.6:(v-.6)/.4;rpx(ctx,0,yy,360,5,mix(sky[i],sky[i+1],f))}
 const sun=theme==='japan'?300:282;rpx(ctx,sun-7,17,14,15,'#f1d29a');rpx(ctx,sun-10,20,20,9,'#f1d29a');
 for(let i=0;i<5;i++){let x=(i*93+Math.floor(time*1.1))%406-30,y=13+(i*11)%24;rpx(ctx,x,y,40+(i%2)*18,3,'#e1cfc640');rpx(ctx,x+7,y-3,23,3,'#e1cfc630')}
 // layered city and terrain
 let horizon=101;
 for(let i=0;i<22;i++){let x=i*18-4,bh=10+(i*39+theme.length*5)%27;if(t>=3)bh+=((i*17)%19);rpx(ctx,x,horizon-bh,15,bh,p.far);if(i%3===0)rpx(ctx,x+3,horizon-bh-2,8,2,darken(p.far,.87));if(t>1)for(let y=horizon-bh+5;y<horizon-6;y+=6)rpx(ctx,x+5,y,3,2,'#efca8c44')}
 if(theme==='spain'||theme==='morocco'||theme==='brazil'){rpx(ctx,0,101,360,11,p.water);for(let i=0;i<17;i++)rpx(ctx,(i*23+time)%360,104+i%3*2,12,1,'#b3c5b133')}
 rpx(ctx,0,112,360,42,p.ground);rpx(ctx,0,124,360,22,'#425158');rpx(ctx,0,122,360,2,'#d1bda0');rpx(ctx,0,147,360,2,'#c7b8a5');for(let i=5;i<360;i+=30)rpx(ctx,i,134,15,1,'#a6aca3');
 for(let q=0;q<42;q++){let xx=(q*67+11)%360,yy=114+(q*17)%10;rpx(ctx,xx,yy,2+(q%3),1,'#e5d1b345')}for(let i=0;i<360;i+=21){rpx(ctx,i,113,1,9,'#4a4b4733');rpx(ctx,i,149,1,5,'#4a4b4733')}
 if(t===0){
  if(theme==='morocco'){building(ctx,32,113,55,50,p,'house',3);building(ctx,95,113,76,45,p,'shop',8);building(ctx,184,113,52,57,p,'house');for(let x=34;x<84;x+=11)rpx(ctx,x,60,6,3,p.wall);rpx(ctx,140,57,14,10,'#52616a');rpx(ctx,144,54,6,3,'#8e9da0');rpx(ctx,111,97,18,16,'#3f514f');rpx(ctx,114,94,12,3,'#3f514f');building(ctx,260,113,65,41,p,'house')}
  if(theme==='spain'){building(ctx,35,113,64,61,p,'house');building(ctx,105,113,105,49,p,'shop');building(ctx,224,113,76,65,p,'house');for(let i=44;i<99;i+=14){rpx(ctx,i,71,10,2,'#34434a');rpx(ctx,i,89,10,2,'#34434a')}}
  if(theme==='usa'){building(ctx,35,113,65,40,p,'house');poly(ctx,[[31,73],[67,54],[104,73]],p.roof);building(ctx,126,113,97,35,p,'shed');poly(ctx,[[121,78],[175,60],[228,78]],p.roof);building(ctx,257,113,66,33,p,'house');poly(ctx,[[253,80],[286,61],[327,80]],p.roof);container(ctx,232,104,'#ba8b57')}
  if(theme==='japan'){building(ctx,44,113,48,75,p,'office');building(ctx,107,113,50,59,p,'shop');building(ctx,173,113,52,80,p,'office');building(ctx,248,113,60,50,p,'shop');for(let [x,y] of [[94,52],[228,47],[161,66]]){rpx(ctx,x,y,7,29,'#31535e');rpx(ctx,x+2,y+2,3,5,'#e7b0a7');rpx(ctx,x+2,y+10,3,5,'#82d0c7');rpx(ctx,x+2,y+18,3,6,'#e3bf87')}}
  if(theme==='brazil'){building(ctx,24,113,75,47,p,'house');building(ctx,109,113,80,40,p,'shop');building(ctx,198,113,63,58,p,'house');building(ctx,272,113,60,35,p,'shed');for(let x=29;x<98;x+=11)rpx(ctx,x,74+(x%2)*4,8,1,p.shade)}
 }else if(t===1){
  if(theme==='morocco'){building(ctx,26,113,83,43,p,'shed');building(ctx,125,113,90,54,p,'warehouse');building(ctx,257,113,69,34,p,'house');rpx(ctx,222,104,34,9,p.wall);rpx(ctx,222,102,34,2,p.light);for(let i=0;i<4;i++)rpx(ctx,225+i*8,105,4,4,p.accent);container(ctx,232,94,'#ab7050')}
  else if(theme==='spain'){building(ctx,28,113,82,42,p,'warehouse');building(ctx,124,113,92,55,p,'office');building(ctx,239,113,77,32,p,'shed');crane(ctx,330,113,p);container(ctx,250,104,p.accent)}
  else if(theme==='usa'){building(ctx,23,113,110,37,p,'warehouse');building(ctx,152,113,91,46,p,'shed');building(ctx,268,113,55,36,p,'office');for(let i=0;i<5;i++)container(ctx,36+i*19,104,i%2?p.accent:'#b67c56')}
  else if(theme==='japan'){building(ctx,34,113,52,66,p,'office');building(ctx,101,113,110,43,p,'factory');building(ctx,228,113,50,60,p,'office');solar(ctx,120,67,5);rpx(ctx,282,59,5,28,p.accent)}
  else{building(ctx,24,113,77,42,p,'shed');building(ctx,114,113,102,50,p,'warehouse');building(ctx,239,113,76,39,p,'shed');crane(ctx,330,113,p);for(let i=0;i<4;i++)container(ctx,227+i*19,104,i%2?p.accent:'#b67c56')}
 }else if(t===2){
  if(theme==='morocco'){building(ctx,26,113,75,64,p,'office');building(ctx,120,113,108,39,p,'factory');building(ctx,263,113,63,59,p,'warehouse');for(let x=28;x<99;x+=13)rpx(ctx,x,49,6,3,p.wall);solar(ctx,124,70,6);crane(ctx,338,113,p);rpx(ctx,235,91,19,22,p.wall);rpx(ctx,239,97,11,16,'#3f514f')}
  else if(theme==='spain'){building(ctx,22,113,69,72,p,'office');building(ctx,106,113,95,44,p,'warehouse');building(ctx,218,113,71,57,p,'factory');crane(ctx,320,113,p);crane(ctx,343,113,p);for(let i=0;i<4;i++)container(ctx,239+i*19,104,i%2?p.accent:'#b5895a')}
  else if(theme==='usa'){building(ctx,20,113,62,69,p,'office');building(ctx,99,113,146,45,p,'factory');building(ctx,265,113,67,37,p,'warehouse');solar(ctx,108,66,8);for(let i=0;i<5;i++)container(ctx,112+i*20,104,i%2?p.accent:'#b5895a')}
  else if(theme==='japan'){building(ctx,27,113,50,77,p,'tower');building(ctx,91,113,154,50,p,'factory');building(ctx,260,113,59,73,p,'tower');solar(ctx,106,60,8);rpx(ctx,248,67,7,28,p.accent)}
  else{building(ctx,20,113,63,63,p,'office');building(ctx,96,113,110,43,p,'factory');building(ctx,220,113,58,50,p,'warehouse');crane(ctx,298,113,p);crane(ctx,338,113,p);for(let i=0;i<4;i++)container(ctx,222+i*19,104,i%2?p.accent:'#bb8254')}
 }else if(t===3){
  if(theme==='morocco'){building(ctx,23,113,66,78,p,'office');building(ctx,104,113,65,91,p,'tower');building(ctx,185,113,68,71,p,'office');building(ctx,269,113,58,55,p,'warehouse');rpx(ctx,104,22,65,3,p.accent);for(let i=0;i<7;i++)rpx(ctx,27+i*8,34,4,3,p.wall);solar(ctx,270,55,3)}
  else if(theme==='spain'){building(ctx,24,113,60,82,p,'tower');building(ctx,106,113,61,97,p,'tower');building(ctx,190,113,68,57,p,'office');building(ctx,274,113,52,43,p,'warehouse');crane(ctx,338,113,p);solar(ctx,194,53,4)}
  else if(theme==='usa'){building(ctx,23,113,65,68,p,'office');building(ctx,102,113,65,98,p,'tower');building(ctx,180,113,59,86,p,'tower');building(ctx,253,113,84,48,p,'factory');rpx(ctx,115,10,39,4,p.accent);solar(ctx,261,64,4)}
  else if(theme==='japan'){building(ctx,20,113,48,87,p,'tower');building(ctx,83,113,53,96,p,'tower');building(ctx,151,113,57,79,p,'tower');building(ctx,222,113,60,101,p,'tower');building(ctx,295,113,41,60,p,'office');for(let x of [72,140,211,284]){rpx(ctx,x,51,5,29,p.accent);rpx(ctx,x+1,55,3,7,'#e4b98e')}}
  else{building(ctx,18,113,64,69,p,'office');building(ctx,100,113,66,99,p,'tower');building(ctx,182,113,65,83,p,'tower');building(ctx,262,113,61,39,p,'warehouse');crane(ctx,335,113,p);container(ctx,278,104,p.accent);container(ctx,297,104,'#b67c56')}
 }else{
  if(theme==='morocco'){building(ctx,13,113,55,73,p,'office');building(ctx,83,113,50,83,p,'tower');building(ctx,146,113,65,109,p,'tower');building(ctx,223,113,53,88,p,'tower');building(ctx,290,113,44,55,p,'office');for(let x=18;x<64;x+=8)rpx(ctx,x,40,4,3,p.wall);rpx(ctx,158,3,42,3,p.light);rpx(ctx,217,88,13,5,p.accent);rpx(ctx,75,100,15,13,p.wall)}
  else if(theme==='spain'){building(ctx,17,113,52,78,p,'tower');building(ctx,82,113,49,95,p,'tower');building(ctx,144,113,66,109,p,'tower');building(ctx,225,113,49,75,p,'tower');building(ctx,287,113,43,51,p,'warehouse');crane(ctx,341,113,p);container(ctx,288,104,p.accent)}
  else if(theme==='usa'){building(ctx,15,113,51,78,p,'tower');building(ctx,75,113,44,95,p,'tower');building(ctx,128,113,72,109,p,'tower');building(ctx,210,113,47,83,p,'tower');building(ctx,271,113,65,58,p,'tower');rpx(ctx,128,5,72,2,p.accent);rpx(ctx,138,3,52,2,p.light);rpx(ctx,113,77,18,7,'#73939a');rpx(ctx,200,86,13,7,'#73939a')}
  else if(theme==='japan'){building(ctx,13,113,42,91,p,'tower');building(ctx,68,113,50,102,p,'tower');building(ctx,130,113,54,86,p,'tower');building(ctx,199,113,57,109,p,'tower');building(ctx,270,113,57,93,p,'tower');for(let x of [58,121,187,259,330]){rpx(ctx,x,43,5,36,p.accent);rpx(ctx,x+1,46,3,7,'#e4b98e');rpx(ctx,x+1,57,3,5,'#ccc0de')}rpx(ctx,179,73,23,5,'#6fa0aa')}
  else{building(ctx,17,113,51,79,p,'tower');building(ctx,81,113,58,100,p,'tower');building(ctx,152,113,55,89,p,'tower');building(ctx,221,113,72,45,p,'factory');crane(ctx,304,113,p);crane(ctx,344,113,p);for(let i=0;i<6;i++)container(ctx,229+(i%5)*20,104-Math.floor(i/5)*8,i%2?p.accent:'#b67c56')}
 }
 // lampposts, freight, architectural details
 for(let x=13;x<360;x+=83){rpx(ctx,x,103,1,19,'#384850');rpx(ctx,x-3,101,7,3,crisis?'#d59076':p.light)}
 truck(ctx,(Math.floor(time*13)+40)%400-32,126,t>1?p.accent:'#a9a49a');if(t>1)truck(ctx,360-(Math.floor(time*10)+100)%400,138,'#9e7a54');
 if(damage){for(let i=0;i<4;i++){let x=189+i*4,y=56-i*8-Math.floor(time*2)%12;rpx(ctx,x,y,13+i*5,7+i*2,'#4d484b77')}rpx(ctx,187,78,3,6,'#ee9862')}
 ctx.restore()
}
const LAND=[
[[27,22],[52,15],[84,17],[100,29],[95,42],[84,47],[94,55],[85,65],[71,66],[66,79],[75,90],[68,93],[58,78],[46,68],[42,55],[28,49],[18,37]],
[[75,89],[91,82],[112,86],[126,102],[123,119],[111,137],[106,148],[96,142],[92,125],[82,112]],
[[105,13],[124,8],[133,15],[129,30],[115,35],[107,24]],
[[151,32],[160,23],[175,27],[184,18],[207,21],[224,13],[262,18],[285,23],[307,32],[316,45],[303,52],[288,54],[281,71],[272,81],[265,74],[253,78],[248,98],[240,91],[230,76],[219,70],[207,67],[201,58],[184,56],[179,65],[166,62],[154,53],[144,47]],
[[160,62],[180,60],[197,72],[202,86],[195,99],[185,117],[180,129],[169,118],[163,104],[151,87],[149,75]],
[[279,109],[290,105],[315,108],[329,121],[323,137],[305,140],[286,133],[276,121]],
[[304,70],[307,61],[310,60],[309,73],[305,78]],
[[260,95],[272,98],[284,99],[283,104],[265,105]]
];
function drawMap(canvas,s,tm=0){if(!canvas)return;let ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.save();ctx.scale(w/350,h/150);rpx(ctx,0,0,350,150,'#162d39');for(let x=0;x<350;x+=25)rpx(ctx,x,0,1,150,'#ffffff0b');for(let y=0;y<150;y+=20)rpx(ctx,0,y,350,1,'#ffffff0b');for(let p of LAND){poly(ctx,p,'#345361');poly(ctx,p.map(([x,y])=>[x,y+1]),'#35515a')}let org=C[s.origin].xy;for(let m of s.markets){if(m===s.origin)continue;let p=C[m].xy,cr=s.shocks.some(sh=>sh.market===null||sh.market===m);ctx.strokeStyle=cr?'#d28e76':'#72bbb0';ctx.lineWidth=.85;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(...org);let cy=Math.min(org[1],p[1])-Math.min(33,Math.abs(org[0]-p[0])*.13);ctx.quadraticCurveTo((org[0]+p[0])/2,cy,...p);ctx.stroke();ctx.setLineDash([]);let f=(tm*.12+Object.keys(C).indexOf(m)*.17)%1;let x=(1-f)**2*org[0]+2*(1-f)*f*(org[0]+p[0])/2+f*f*p[0],y=(1-f)**2*org[1]+2*(1-f)*f*cy+f*f*p[1];rpx(ctx,x-1,y-1,3,2,'#edc27a')}
 for(let [m,c] of Object.entries(C)){let [x,y]=c.xy,on=s.markets.includes(m),cr=s.shocks.some(sh=>sh.market===null||sh.market===m);rpx(ctx,x-3,y-3,7,7,on?(cr?'#a16c60':m===s.origin?'#9d8053':'#4c8c84'):'#516a73');rpx(ctx,x-1,y-1,3,3,on?(cr?'#f0a08c':m===s.origin?'#f3d194':'#99e0cd'):'#91a5a9');if(m===s.origin){ctx.font='bold 6px sans-serif';ctx.fillStyle='#f6d69d';ctx.fillText(c.city,x+5,y-5)}}ctx.restore()}
function assetArt(canvas,a){if(!canvas)return;let ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.save();ctx.scale(w/140,h/48);let p=palette(selectedMarket);rpx(ctx,0,0,140,48,'#29414b');for(let i=0;i<9;i++)rpx(ctx,i*18,27-(i*7%12),15,21+(i*7%12),'#23363e');rpx(ctx,0,37,140,11,'#67716e');if(a.art==='solar'){solar(ctx,12,31,7);rpx(ctx,108,23,15,14,'#71818a')}else if(a.art==='port'){crane(ctx,30,36,p);crane(ctx,94,36,p);for(let i=0;i<5;i++)container(ctx,12+i*19,36,i%2?p.accent:'#ad7959');container(ctx,35,28,'#b38c5d')}else if(a.art==='fleet'){building(ctx,18,36,65,21,p,'warehouse');truck(ctx,88,36,p.accent);truck(ctx,49,36,'#aa895f')}else if(a.art==='tower'||a.art==='complex'){building(ctx,31,37,29,30,p,'tower');building(ctx,72,37,32,35,p,'tower')}else{building(ctx,30,37,77,a.art==='office'?30:24,p,a.art==='office'?'office':a.art==='shop'?'shop':a.art==='factory'?'factory':'warehouse');if(a.art==='factory')solar(ctx,41,12,3)}ctx.restore()}
/* A balanced title mosaic, rather than a fixed preferred country. */
function introScene(canvas){if(!canvas)return;let ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.imageSmoothingEnabled=false;for(let i=0;i<ORIGINS.length;i++){let tmp=document.createElement('canvas');tmp.width=360;tmp.height=154;scene(tmp,ORIGINS[i],0,4);let x=Math.round(i*w/ORIGINS.length),next=Math.round((i+1)*w/ORIGINS.length);ctx.drawImage(tmp,116,0,128,154,x,0,next-x,h);if(i)rpx(ctx,x,0,1,h,'#101722')}}
/* Residential art is separate from commercial development and reflects the chosen home. */
function homeScene(canvas,m,t,time=0){if(!canvas)return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,p=palette(m),theme=C[m].theme;ctx.imageSmoothingEnabled=false;ctx.save();ctx.scale(w/360,h/154);let grad=ctx.createLinearGradient(0,0,0,125);p.sky.forEach((v,i)=>grad.addColorStop(i/2,v));ctx.fillStyle=grad;ctx.fillRect(0,0,360,154);rpx(ctx,280,18,16,16,'#f3d9a8');rpx(ctx,277,22,22,8,'#f3d9a8');
 for(let i=0;i<20;i++){let bh=12+(i*19+theme.length)%42;rpx(ctx,i*19,110-bh,17,bh,p.far)}
 rpx(ctx,0,112,360,42,p.ground);rpx(ctx,0,137,360,17,'#48515a');rpx(ctx,0,135,360,2,'#d7c6a9');for(let i=0;i<360;i+=30)rpx(ctx,i,145,13,1,'#979da1');for(let i=0;i<360;i+=14)rpx(ctx,i,119,1,16,'#2d33453f');
 let x=t===0?122:t===1?101:t===2?76:t===3?55:33,ww=360-2*x,hh=[44,58,66,79,91][t];let kind=theme==='japan'?'office':'house';
 if(t===0){building(ctx,21,112,78,66,p,'house');building(ctx,238,112,82,69,p,'house');building(ctx,x,112,ww,hh,p,kind);rpx(ctx,x+5,95,ww-10,15,'#354554');rpx(ctx,x+9,99,ww-18,2,p.light);rpx(ctx,x+ww/2-9,94,18,18,'#3b4b57');if(theme==='usa')poly(ctx,[[x-5,112-hh],[180,112-hh-16],[x+ww+5,112-hh]],p.roof);}
 else{building(ctx,x,112,ww,hh,p,kind);if(theme==='usa'||theme==='spain'||theme==='brazil'){poly(ctx,[[x-5,112-hh],[180,112-hh-17],[x+ww+5,112-hh]],p.roof);rpx(ctx,x+4,112-hh,ww-8,3,p.light)}else if(theme==='morocco'){for(let i=x+2;i<x+ww-2;i+=10)rpx(ctx,i,110-hh,5,4,p.wall)}else {rpx(ctx,x-4,110-hh,ww+8,4,p.accent);rpx(ctx,x+9,98,ww-18,2,p.accent)}if(t>=2){building(ctx,x-16,112,36,35,p,'house');building(ctx,x+ww-20,112,36,35,p,'house');rpx(ctx,x+22,117,ww-44,13,'#c7b9a2');for(let i=x+22;i<x+ww-22;i+=9)rpx(ctx,i,120,5,5,i%2?p.accent:p.shade)}if(t>=3){rpx(ctx,x+5,116,ww-10,16,'#a8957b');rpx(ctx,x+ww/2-28,118,56,10,p.water);rpx(ctx,x+ww/2-25,119,50,1,'#96b5bc');rpx(ctx,x-6,124,5,12,p.wall);rpx(ctx,x+ww,124,5,12,p.wall)}if(t===4){building(ctx,18,112,38,51,p,'house');building(ctx,301,112,38,51,p,'house');rpx(ctx,20,127,320,4,p.shade);for(let i=20;i<340;i+=18)rpx(ctx,i,123,3,7,p.wall);rpx(ctx,163,125,34,11,'#3e4c56');}}
 for(let x=14;x<360;x+=83){rpx(ctx,x,113,1,23,'#354451');rpx(ctx,x-3,111,7,3,p.light)}truck(ctx,(Math.floor(time*6)+80)%400-30,138,'#8e8990');ctx.restore()}
