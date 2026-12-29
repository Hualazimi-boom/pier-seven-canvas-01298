// A deterministic miniature cut out of layered silhouettes.
function coast(s){
 const c=document.querySelector('canvas'),g=c.getContext('2d');
 c.width=2240;c.height=560;g.scale(2,2);
 let seed=312;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
 const poly=(d,t)=>{g.fillStyle=t;g.fill(new Path2D(d))};
 const line=(d,t,w=1)=>{g.strokeStyle=t;g.lineWidth=w;g.stroke(new Path2D(d))};
 const dot=(x,y,r,t)=>{g.fillStyle=t;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 const grad=(a,b,colors)=>{let q=g.createLinearGradient(a,0,b||0,b?0:280);colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));return q};
 rect(0,0,1120,280,grad(0,0,['#0b1c37','#306285',s.flags.send?'#f5b27e':'#9dcac0','#0c3950']));
 for(let i=0;i<118;i++)dot(rnd()*1120,rnd()*147,rnd()*1.16,'#f9efcc');
 const moon=769;
 for(let r=93;r>36;r-=9)dot(moon,82,r,'#ffeabe09');
 dot(moon,82,36,'#ffebbd');
 for(let i=0;i<16;i++)rect(498+rnd()*585,70+rnd()*65,28+rnd()*107,1+rnd()*3,'#ebebd72b');
 for(let j=0;j<2;j++){
  let path='M0 190';
  for(let i=0;i<=1140;i+=15)path+='L'+i+' '+(152+16*j+Math.sin(i/46+j)*11+rnd()*11);
  poly(path+'V202H0Z',j?'#1b4055':'#365e73');
 }
 rect(0,182,1120,98,'#22556c');
 for(let i=0;i<525;i++)rect(rnd()*1120,183+rnd()*96,3+rnd()*49,rnd()*2,i%2?'#102d4455':'#9dcdc542');
 for(let i=0;i<74;i++)rect(moon-6+(rnd()-.5)*(16+i*.67),182+i,5+rnd()*21,1.5,'#fbe0a986');
 const dark='#0b2335',gold=s.flags.send?'#fff6a0':'#ffc487';
 poly('M864 201L898 181L929 176L965 164L1001 177L1030 167L1120 173V207Z',dark);
 poly('M953 179L961 91H976L986 179Z','#f4d5a7');
 poly('M969 91H976L986 179H971Z','#946455');
 poly('M958 119H979L981 136H956Z','#c74d37');
 rect(955,88,27,6,dark);rect(958,68,21,20,dark);rect(961,70,15,16,gold);
 poly('M952 68L969 55L985 68Z',dark);rect(968,44,2,14,dark);
 poly('M964 72L610 87L610 145L964 84Z',grad(610,964,['#ffde8b00',s.flags.send?'#ffe59c99':'#ffe59c40']));
 for(const x of [915,987,1023,1060]){
  rect(x,154,34,23,dark);poly('M'+(x-5)+' 155l22 -17l22 17Z',dark);
  rect(x+6,160,5,7,gold);rect(x+20,160,5,7,gold);
 }
 line('M0 245H733L826 279',dark,8);
 for(let x=20;x<800;x+=34)rect(x,245+Math.max(0,x-730)*.36,9,38,dark);
 g.save();g.translate(s.card==='stranded'?-359:s.card==='together'?75:0,0);
 for(let x=90;x<665;x+=144){
  rect(x,191,140,49,dark);rect(x,215,140,3,'#b15e42');rect(x,185,133,6,'#285069');
  for(let j=0;j<8;j++)rect(x+7+j*16,197,11,12,rnd()>.24?gold:'#865e48');
  for(let j=0;j<3;j++)dot(x+24+j*46,239,7,dark);
 }
 poly('M647 235V187H680Q712 187 726 225V239H647Z',dark);
 poly('M685 193Q702 195 711 211H686Z',gold);
 dot(720,223,4,'#fff6cc');poly('M722 220L857 238V259L722 226Z',grad(720,857,['#ffe29988','#ffe29900']));g.restore();
 for(let x=278;x<675;x+=167){
  rect(x,123,4,121,dark);line('M'+x+' 126q81 46 167 0',dark,1.4);
  rect(x-7,127,17,4,dark);
 }
 rect(0,0,730,280,grad(0,730,['#061725','#0b1e32ee','#0c213900']));
 for(let i=0;i<4;i++)line('M'+(817+i*19)+' '+(61-i%3*9)+'q4 -2 7 3q2 -6 6 -6',dark,1.6);
}
