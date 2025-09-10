const canvas=document.getElementById("c")
const ctx=canvas.getContext("2d")
const key=new Map()
canvas.width=1300
canvas.height=800
let mode=1
let boss=1
let mouse={x:0,y:0,w:5,h:5}
let hole={x:600,y:350,w:100,h:100}
let editorMode=false
let activeHole=false
let training=false
let hf=false
let speedTrainingTimeLeft=60
let defenceTrainingTimeLeft=30
let speedTrainingDistanceTraveled=1000
let te=0
let hs=0

let
zzfxV=.3,
zzfxX=new AudioContext,
zzfx=
(p=1,k=.05,b=220,e=0,r=0,t=.1,q=0,D=1,u=0,y=0,v=0,z=0,l=0,E=0,A=0,F=0,c=0,w=1,m=0,B=0
,N=0)=>{let M=Math,d=2*M.PI,R=44100,G=u*=500*d/R/R,C=b*=(1-k+2*k*M.random(k=[]))*d/R,
g=0,H=0,a=0,n=1,I=0,J=0,f=0,h=N<0?-1:1,x=d*h*N*2/R,L=M.cos(x),Z=M.sin,K=Z(x)/4,O=1+K,
X=-2*L/O,Y=(1-K)/O,P=(1+h*L)/2/O,Q=-(h+L)/O,S=P,T=0,U=0,V=0,W=0;e=R*e+9;m*=R;r*=R;t*=
R;c*=R;y*=500*d/R**3;A*=d/R;v*=d/R;z*=R;l=R*l|0;p*=zzfxV;for(h=e+m+r+t+c|0;a<h;k[a++]
=f*p)++J%(100*F|0)||(f=q?1<q?2<q?3<q?Z(g**3):M.max(M.min(M.tan(g),1),-1):1-(2*g/d%2+2
)%2:1-4*M.abs(M.round(g/d)-g/d):Z(g),f=(l?1-B+B*Z(d*a/l):1)*(f<0?-1:1)*M.abs(f)**D*(a
<e?a/e:a<e+m?1-(a-e)/m*(1-w):a<e+m+r?w:a<h-c?(h-a-c)/t*w:0),f=c?f/2+(c>a?0:(a<h-c?1:(
h-a)/c)*k[a-c|0]/2/p):f,N?f=W=S*T+Q*(T=U)+P*(U=f)-Y*V-X*(V=W):0),x=(b+=u+=y)*M.cos(A*
H++),g+=x+x*E*Z(a**5),n&&++n>z&&(b+=v,C+=v,n=0),!l||++I%l||(b=C,u=G,n=n||1);p=zzfxX.
createBuffer(1,h,R);p.getChannelData(0).set(k);b=zzfxX.createBufferSource();
b.buffer=p;b.connect(zzfxX.destination);b.start()}

if(!localStorage.old||editorMode){
localStorage.acc=1
localStorage.hp=1
localStorage.def=1
localStorage.dmg=1
localStorage.bl=1
localStorage.rk=1
localStorage.uk=1
localStorage.old=true}

class Player {
    constructor(){ 
        this.x=108;
        this.y=108;
        this.w=90;
        this.h=135;
        this.dis=0;
        this.acc=0.1+Number(localStorage.acc)/1000;
        this.hp=1+19+Number(localStorage.hp);
        this.def=1-(Number(localStorage.def)/200);
        this.dmg=1+(Number(localStorage.dmg)/10);
        this.po=false;
        this.pop=false;
        this.s=1;
        this.hp2=1;
        this.xv=0;
        this.yv=0;
        this.c=0;
        this.img=new Image();
        this.img.src="./s.png";
    }
    p(){
        if(!this.po&&this.c<1){
            this.po=true
            player.c=300
            j();
            function j(){
                player.s*=1.0075;
                if(player.s>1.4){f();return}
                setTimeout(j,10)
            }
            function f(){
                player.s*=0.9925;
                if(player.s<1){player.s=1;player.po=false;player.pop=true;setTimeout(g,500);return}
                setTimeout(f,10)
            } 
            function g(){player.pop=false;}
        }
    }
    d(){
        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor='black';
        ctx.shadowBlur=20;
        ctx.drawImage(this.img, 0, 18, 13, 18, this.x, this.y, this.w*this.s, this.h*this.s);
        if(mode===3.2){
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,100,15);
            ctx.fillStyle="#1FFF0F";
            ctx.fillRect(this.x-5,this.y-25,this.hp2*20,15);
        }
        if(mode===2.1){
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,100*this.s,15);
            ctx.fillStyle="#1FFF0F";
            ctx.fillRect(this.x-5,this.y-25,(this.s*100)*(this.hp/(1+19+Number(localStorage.hp))),15)
        }
        if(mode===4.3){
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,100*this.s,15);
            ctx.fillStyle="#1FFF0F";
            ctx.fillRect(this.x-5,this.y-25,(this.s*(this.hp*2)),15)
        }
    }
    u(){
        if(key.get("w")){this.yv-=this.acc}
        if(key.get("a")){this.xv-=this.acc}
        if(key.get("s")){this.yv+=this.acc}
        if(key.get("d")){this.xv+=this.acc}
        if(mode===2){if(this.x>1210-50){this.xv*=-1}if(this.x<50){this.xv*=-1}if(this.y>665-50){this.yv*=-1}if(this.y<0+50){this.yv*=-1}
        if(activeHole&&colliding(this,hole)){this.xv*=-1;this.yv*=-1}}
        if(mode===2.1){if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50){this.yv*=-1;this.y-=5}if(this.y<0+50){this.yv*=-1;this.y+=5}
        if(activeHole&&colliding(this,hole)){this.xv*=-1;this.yv*=-1}}
        if(mode===3.1){if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50-250){this.yv*=-1;this.y-=5}if(this.y<300){this.yv*=-1;this.y+=5}}
        if(mode===3.2){if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50){this.yv*=-1;this.y-=5}if(this.y<0+50){this.yv*=-1;this.y+=5}
        if(activeHole&&colliding(this,hole)){this.xv*=-1;this.yv*=-1};if(colliding(this,fish)){fish.e()};if(this.hp2>5){mode=3;localStorage.hp=Number(localStorage.hp)+2.5}}
        if(mode===3.3){if(this.x>1110){this.xv*=-1;this.x-=5}if(this.x<100){this.xv*=-1;this.x+=5}if(this.y>800-235){this.yv*=-1;this.y-=5}if(this.y<100){this.yv*=-1;this.y+=5}}
        if(mode===3.4){if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50-250){this.yv*=-1;this.y-=5}if(this.y<300){this.yv*=-1;this.y+=5}}
        this.yv*=0.99;
        this.xv*=0.99;
        this.x+=this.xv;
        this.y+=this.yv;
        this.dis+=Math.abs(this.xv+this.yv);
        if(mode===4.3){
            this.acc=0.11
            this.def=0.995
            this.dmg=2
            if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50){this.yv*=-1;this.y-=5}if(this.y<0+50){this.yv*=-1;this.y+=5}
        }
    }
}

class Enemy{
    constructor(){
        this.x=1108;
        this.y=558;
        this.w=90;
        this.h=135;
        this.acc=0.1 // 0.1 - 0.2
        this.hp=20 // 20-120
        this.def=1-0.005 // 0.005-0.5
        this.dmg=2 // 2-11
        this.xv=0;
        this.yv=0;
        this.oh;
        this.s=1;
        this.m={u:true,d:false,l:true,r:false}
        this.img=new Image();
        this.img.src="./s.png";
        this.po=false;
        this.pop=false;
        this.s=1;
        this.l=0;
    }
    c(){
        if(mode===2.1){
            if(boss===1){
                this.acc=0.11
                this.hp=20
                this.def=0.995
                this.dmg=2
            }
            if(boss===2){
                this.acc=0.128
                this.hp=40
                this.def=0.896
                this.dmg=3.8
            }
            if(boss===3){
                this.acc=0.146
                this.hp=60
                this.def=0.797
                this.dmg=5.6
            }
            if(boss===4){
                this.acc=0.164
                this.hp=80
                this.def=0.698
                this.dmg=7.4
            }
            if(boss===5){
                this.acc=0.182
                this.hp=100
                this.def=0.599
                this.dmg=9.2
            }
            if(boss===6){
                this.acc=0.2
                this.hp=120
                this.def=0.5
                this.dmg=11
            }
        }
        this.oh=this.hp;
    }
    p(){
        if(!this.po&&this.l<1){
            this.po=true
            this.l=300
            j();
            function j(){
                enemy.s*=1.0075;
                if(enemy.s>1.4){f();return}
                setTimeout(j,10)
            }
            function f(){
                enemy.s*=0.9925;
                if(enemy.s<1){enemy.s=1;enemy.po=false;enemy.pop=true;setTimeout(g,500);return}
                setTimeout(f,10)
            } 
            function g(){enemy.pop=false;}
        }
    }
    d(){
        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor='black';
        ctx.shadowBlur=20;
        if(mode===2.1){
            if(boss===1){
                ctx.drawImage(this.img,0,18,13,18,this.x,this.y,this.w,this.h)
            }
            if(boss===2){
                ctx.drawImage(this.img,13,18,13,18,this.x,this.y,this.w,this.h)
            }
            if(boss===3){
                ctx.drawImage(this.img,0,0,13,18,this.x,this.y,this.w,this.h)
            }
            if(boss===4){
                ctx.drawImage(this.img,26,18,13,18,this.x,this.y,this.w,this.h)
            }
            if(boss===5){
                ctx.drawImage(this.img,26,0,13,18,this.x,this.y,this.w,this.h)
            }
            if(boss===6){
                ctx.drawImage(this.img,13,0,13,18,this.x,this.y,this.w,this.h)
            }
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,this.s*100,15)
            ctx.fillStyle="#1FFF0F"
            ctx.fillRect(this.x-5,this.y-25,(this.s*100)*(this.hp/this.oh),15)
        }
        if(mode===3.3){
            ctx.drawImage(this.img, 13, 0, 13, 18, this.x, this.y, this.w, this.h)
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,100,15)
            ctx.fillStyle="#1FFF0F"
            ctx.fillRect(this.x-5,this.y-25,this.hp*5,15)
        }
        if(mode===4.3){
            ctx.drawImage(this.img, 0, 0, 13, 18, this.x, this.y, this.w*this.s, this.h*this.s)
            ctx.fillStyle='rgba(0,0,0,0.3)'
            ctx.fillRect(this.x-5,this.y-25,100*this.s,15)
            ctx.fillStyle="#1FFF0F"
            ctx.fillRect(this.x-5,this.y-25,(this.hp*2)*this.s,15)
        }
    }
    u(){
        if(mode===4.3){
        this.acc=0.11
        this.def=0.995
        this.dmg=2
        if(key.get("ArrowUp")){this.yv-=this.acc}
        if(key.get("ArrowLeft")){this.xv-=this.acc}
        if(key.get("ArrowDown")){this.yv+=this.acc}
        if(key.get("ArrowRight")){this.xv+=this.acc}
        if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50){this.yv*=-1;this.y-=5}if(this.y<0+50){this.yv*=-1;this.y+=5}

        if(colliding(this,player)&&(Math.abs(this.xv)+Math.abs(this.yv))<(Math.abs(player.xv)+Math.abs(player.yv))){
            if(player.pop){
                this.hp-=(player.dmg/8)*this.def;
                return
            }
            this.hp-=(player.dmg/10)*this.def}
        if(this.hp<0){mode=4}

        if(colliding(this,player)&&(Math.abs(this.xv)+Math.abs(this.yv))>(Math.abs(player.xv)+Math.abs(player.yv))){
            /*if(enemy.pop){
                this.hp-=(player.dmg/8)*this.def;
                return
            }*/
        player.hp-=(this.dmg/10)*player.def}
        if(player.hp<0){mode=4}
    
        }
        
        if(mode===3.3){
        if(this.x>1110){this.xv*=-1;;this.x-=5}if(this.x<100){this.xv*=-1;this.x+=5}if(this.y>800-235){this.yv*=-1;this.y-=5}if(this.y<100){this.yv*=-1;this.y+=5}
        if(colliding(this,player)&&(Math.abs(this.xv)+Math.abs(this.yv))<(Math.abs(player.xv)+Math.abs(player.yv))){
        if(player.pop){this.hp-=(player.dmg/8)*this.def;return}this.hp-=(player.dmg/10)*this.def}
        if(this.hp<0){mode=3;localStorage.dmg=Number(localStorage.dmg)+2.5}}
        if(mode===2.1){
        if(this.x>1210-50){this.xv*=-1;this.x-=5}if(this.x<50){this.xv*=-1;this.x+=5}if(this.y>665-50){this.yv*=-1;this.y-=5}if(this.y<0+50){this.yv*=-1;this.y+=5}
        if(activeHole&&colliding(this,hole)){this.xv*=-1;this.yv*=-1}
        if(colliding(this,player)&&colliding(this,player)&&(Math.abs(this.xv)+Math.abs(this.yv))<(Math.abs(player.xv)+Math.abs(player.yv))){
        if(player.pop){this.hp-=(player.dmg/8)*this.def;return}this.hp-=(player.dmg/10)*this.def}
        if(this.hp<0){mode=2;
        if(boss===1&&Number(localStorage.bl)===1){localStorage.bl=2;return}
        if(boss===2&&Number(localStorage.bl)===2){localStorage.bl=3;return}
        if(boss===3&&Number(localStorage.bl)===3){localStorage.bl=4;return}
        if(boss===4&&Number(localStorage.bl)===4){localStorage.bl=5;return}
        if(boss===5&&Number(localStorage.bl)===5){localStorage.bl=6;return}
        if(boss===6&&Number(localStorage.bl)===6){localStorage.bl=7;return}}
        if(this.m.u){this.yv-=this.acc}
        if(this.m.l){this.xv-=this.acc}
        if(this.m.d){this.yv+=this.acc}
        if(this.m.r){this.xv+=this.acc}
        if((Math.abs(this.xv)+Math.abs(this.yv))>6){
        if(this.x<player.x-50){this.m.r=true;this.m.l=false}
        if(this.x>player.x+50){this.m.r=true;this.m.l=false}
        if(this.y<player.y-50){this.m.u=true;this.m.d=false}
        if(this.y>player.y+50){this.m.d=true;this.m.u=false}}
        if((Math.abs(this.xv)+Math.abs(this.yv))<6){
        if(this.x<player.x-50){this.m.r=false;this.m.l=true}
        if(this.x>player.x+50){this.m.r=false;this.m.l=true}
        if(this.y<player.y-50){this.m.u=false;this.m.d=true}
        if(this.y>player.y+50){this.m.d=false;this.m.u=true}}}
        this.x+=this.xv;this.y+=this.yv
        if(!mode===3.3){return}
        this.yv*=0.99
        this.xv*=0.99
    }
        
}


class Fish {
    constructor(){
        this.t=Math.floor(Math.random()*4)+1;
        this.tt=Math.floor(Math.random()*4)+1;
        this.x;this.y;
        this.v=true;
        if(this.tt===1){this.x=605;this.y=258;}
        if(this.tt===2){this.x=505;this.y=355;}
        if(this.tt===3){this.x=705;this.y=360;}
        if(this.tt===4){this.x=600;this.y=460;}
        this.w=90;
        this.h=90;
        this.img=new Image();
        this.img.src="./f.png";
    }
    e(){
        if(this.v){
            player.hp2+=1
            player.hp+=1
            this.v=false
            setTimeout(()=>this.r(),5000)
        }
    }
    r(){
        this.v=true
        fish.t=Math.floor(Math.random()*4)+1;fish.tt=Math.floor(Math.random()*4)+1
    }
    d(){
        if(!activeHole||!this.v){return;}
        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor='black';
        ctx.shadowBlur=20;
        if(this.t===1){ctx.drawImage(this.img, 0, 0, 16, 16, this.x, this.y, this.w, this.h)}
        if(this.t===2){ctx.drawImage(this.img, 16, 0, 16, 16, this.x, this.y, this.w, this.h)}
        if(this.t===3){ctx.drawImage(this.img, 0, 16, 16, 16, this.x, this.y, this.w, this.h)}
        if(this.t===4){ctx.drawImage(this.img, 16, 16, 16, 16, this.x, this.y, this.w, this.h)}
    }
    u(){
        if(this.tt===1){this.x=605;this.y=258}
        if(this.tt===2){this.x=505;this.y=355}
        if(this.tt===3){this.x=705;this.y=360}
        if(this.tt===4){this.x=600;this.y=460}
    }
}

class Blocker{
constructor(){
this.x;
this.y;
this.w=135;
this.h=135;
this.xv=5;
};d(){
ctx.lineWidth=4.5;ctx.fillStyle='rgba(0,0,0,0.6)'
ctx.fillRect(this.x,this.y,this.w,this.h)
ctx.strokeRect(this.x,this.y,this.w,this.h)
};u(){
if(colliding(this,player)){
player.xv*=-1;player.x-=5
this.xv*=-1}this.x+=this.xv
if(this.x>1210-100){this.xv*=-1;this.x-=5}if(this.x<100){this.xv*=-1;this.x+=5}}}

let player=new Player()
let fish=new Fish()
let enemy=new Enemy()
let blocker=new Blocker()
let iceimg=new Image()
let tutorialmenucatimg=new Image();
tutorialmenucatimg.src="./s.png";
iceimg.src="./i.png";
let b1={x:320,y:285,w:650,h:75}
let b2={x:320,y:435,w:650,h:75}
let b3={x:320,y:585,w:650,h:75}
let b4={x:300,y:400,w:100,h:200}
let b5={x:500,y:400,w:100,h:200}
let b6={x:700,y:400,w:100,h:200}
let b7={x:900,y:400,w:100,h:200}
let b8={x:307,y:310,w:90,h:135}
let b9={x:507,y:310,w:90,h:135}
let b10={x:707,y:310,w:90,h:135}
let b11={x:907,y:310,w:90,h:135}
let b12={x:507,y:510,w:90,h:135}
let b13={x:707,y:510,w:90,h:135}
let b14={x:320,y:285,w:650,h:75}
let b15={x:320,y:435,w:650,h:75}
let b16={x:320,y:585,w:650,h:75}



function main(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let x = 0; x < 26; x++) {
        for (let y = 0; y < 16; y++) {
            const dx = x * 50;const dy = y * 50;
            ctx.shadowColor='black';ctx.shadowBlur=20
            ctx.drawImage(iceimg,0,0,13,13,dx,dy,50,50)
            let dark;let extradark
            if(mode===1){dark=x===0||y===0||y===12||y===9||y===6||y===3||x===25||y===15}
            if(mode===2){dark=x===0||y===0||y===3||x===25||y===15}
            if(mode===2.1){dark=x===0||y===0||x===25||y===15}
            if(mode===3){dark=x===0||y===0||x===25||y===15||y===4||y===3||y===2}
            if(mode===3.1){dark=x===0||y===0||y===1||y===2||y===3||y===4||y===5||x===25||y===15||y===14||y===13||y===12||y===11||y===10}
            if(mode===3.2){dark=x===0||y===0||x===25||y===15}
            if(mode===3.3){dark=x===0||x===1||y===0||y===1||x===24||x===25||y===15||y===14}
            if(mode===3.4){dark=x===0||y===0||y===1||y===2||y===3||y===4||y===5||x===25||y===15||y===14||y===13||y===12||y===11||y===10}
            if(mode===4){dark=x===0||y===0||y===12||y===9||y===6||y===3||x===25||y===15}
            if(mode===4.1){dark=x===0||y===0||x===25||y===15}
            if(mode===4.2){dark=x===0||y===0||x===25||y===15}
            if(mode===4.3){dark=x===0||y===0||x===25||y===15}
            if(mode===2.1&&activeHole){extradark=(x===13&&y===8)||(x===13&&y===7)||(x===12&&y===8)||(x===12&&y===7)}
            if(mode===3.2&&activeHole){extradark=(x===13&&y===8)||(x===13&&y===7)||(x===12&&y===8)||(x===12&&y===7)}
            if(dark){ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(dx,dy,50,50)}
            if(extradark){ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(dx,dy,50,50)}
        }
    }
    if (mode===1){
        ctx.font = '108px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Black Ice",180,230);
        ctx.fillStyle = 'white';
        ctx.fillText("Black Ice",170,220);
        ctx.font = '55px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Battle Mode",355,350+5);
        ctx.fillText("Boss Fight",390,500+5);
        ctx.fillText("Training",435,650+5);
        ctx.fillStyle = 'white';
        ctx.fillText("Battle Mode",345,350-5);
        ctx.fillText("Boss Fight",380,500-5);
        ctx.fillText("Training",425,650-5);
    }
    if (mode===2){
        activeHole=false;
        hf=false;
        ctx.font = '90px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Select Boss",170,230);
        ctx.fillStyle = 'white';
        ctx.fillText("Select Boss",160,220);

        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor='black';
        ctx.shadowBlur=20;
        ctx.drawImage(tutorialmenucatimg, 0, 18, 13, 18, 307, 310, 90, 135);
        if(Number(localStorage.bl)===1){ctx.filter = "brightness(0)"}
        ctx.drawImage(tutorialmenucatimg, 13, 18, 13, 18, 507, 310, 90, 135);
        if(Number(localStorage.bl)===2){ctx.filter = "brightness(0)"}
        ctx.drawImage(tutorialmenucatimg, 0, 0, 13, 18, 707, 310, 90, 135);
        if(Number(localStorage.bl)===3){ctx.filter = "brightness(0)"}
        ctx.drawImage(tutorialmenucatimg, 26, 18, 13, 18, 907, 310, 90, 135);
        if(Number(localStorage.bl)===4){ctx.filter = "brightness(0)"}
        ctx.drawImage(tutorialmenucatimg, 26, 0, 13, 18, 507, 510, 90, 135);
        if(Number(localStorage.bl)===5){ctx.filter = "brightness(0)"}
        ctx.drawImage(tutorialmenucatimg, 13, 0, 13, 18, 707, 510, 90, 135);
        ctx.filter = "none";
    }
    if(mode==2.1){
        player.d();
        player.u();
        enemy.d();
        enemy.u();
        fish.d();
        fish.u();
        player.c-=1;
        te+=1;
        if((Math.abs(player.x)+650>200)&&(Math.abs(enemy.x)+650>200)&&te>1800&&!hf){;activeHole=true;m()}else{activeHole=false}
    }
    if (mode===3){
        if(Number(localStorage.hp)>99){localStorage.hp=99}
        if(Number(localStorage.def)>99){localStorage.def=99}
        if(Number(localStorage.dmg)>99){localStorage.dmg=99}
        if(Number(localStorage.acc)>99){localStorage.acc=99}
        ctx.font = '70px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Select Training",140,230);
        ctx.fillStyle = 'white';
        ctx.fillText("Select Training",130,220);
        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor='black';
        ctx.shadowBlur=20;
        ctx.drawImage(tutorialmenucatimg, 0, 0, 13, 18, 307, 435, 90, 135);
        ctx.drawImage(tutorialmenucatimg, 13, 18, 13, 18, 507, 435, 90, 135);
        ctx.drawImage(tutorialmenucatimg, 13, 0, 13, 18, 707, 435, 90, 135);
        ctx.drawImage(tutorialmenucatimg, 0, 18, 13, 18, 907, 435, 90, 135);
        ctx.font = '30px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Defence",252+3,393+3);
        ctx.fillText("Health",465+3,643+3);
        ctx.fillText("Damage",663+3,393+3);
        ctx.fillText("Speed",875+3,643+3);
        ctx.fillStyle = 'white';
        ctx.fillText("Defence",252-3,393-3);
        ctx.fillText("Health",465-3,643-3);
        ctx.fillText("Damage",663-3,393-3);
        ctx.fillText("Speed",875-3,643-3);
        ctx.font = '25px "Press Start 2P"';
        ctx.fillStyle = 'black';
        if(Number(localStorage.hp>9)){ctx.fillText((localStorage.hp).toString()[0]+" "+(localStorage.hp).toString()[1],515+3,341+3);}
        else{ctx.fillText(0+" "+(localStorage.hp).toString()[0],515+3,341+3);}
        if(Number(localStorage.acc>9)){ctx.fillText((localStorage.acc).toString()[0]+" "+(localStorage.acc).toString()[1],915+3,341+3);}
        else{ctx.fillText(0+" "+(localStorage.acc).toString()[0],915+3,341+3);}
        if(Number(localStorage.def>9)){ctx.fillText((localStorage.def).toString()[0]+" "+(localStorage.def).toString()[1],315+3,691+3);}
        else{ctx.fillText(0+" "+(localStorage.def).toString()[0],315+3,691+3);}
        if(Number(localStorage.dmg>9)){ctx.fillText((localStorage.dmg).toString()[0]+" "+(localStorage.dmg).toString()[1],715+3,691+3);}
        else{ctx.fillText(0+" "+(localStorage.dmg).toString()[0],715+3,691+3);}
        ctx.fillStyle = 'white';
        if(Number(localStorage.hp>9)){ctx.fillText((localStorage.hp).toString()[0]+" "+(localStorage.hp).toString()[1],515-3,341-3);}
        else{ctx.fillText(0+" "+(localStorage.hp).toString()[0],515-3,341-3);}
        if(Number(localStorage.acc>9)){ctx.fillText((localStorage.acc).toString()[0]+" "+(localStorage.acc).toString()[1],915-3,341-3);}
        else{ctx.fillText(0+" "+(localStorage.acc).toString()[0],915-3,341-3);}
        if(Number(localStorage.def>9)){ctx.fillText((localStorage.def).toString()[0]+" "+(localStorage.def).toString()[1],315-3,691-3);}
        else{ctx.fillText(0+" "+(localStorage.def).toString()[0],315-3,691-3);}
        if(Number(localStorage.dmg>9)){ctx.fillText((localStorage.dmg).toString()[0]+" "+(localStorage.dmg).toString()[1],715-3,691-3);}
        else{ctx.fillText(0+" "+(localStorage.dmg).toString()[0],715-3,691-3);}                          
    }
    if(mode===3.1){
        blocker.d()
        blocker.u()
        player.d()
        player.u()
        ctx.font = '90px "Press Start 2P"';
        ctx.fillStyle = 'black';ctx.fillText("Time: " + Math.round(defenceTrainingTimeLeft),293+5,204+5);
        ctx.fillStyle = 'white';ctx.fillText("Time: " + Math.round(defenceTrainingTimeLeft),293-5,204-5);
        activeHole=false
    }
    if(mode===3.2){
        player.d();
        player.u();
        fish.d();
        fish.u();
        activeHole=true;
    }
    if(mode===3.3){
        enemy.d();
        enemy.u();
        player.d();
        player.u();
        player.c-=1;
        activeHole=false;
    }
    if(mode===3.4){
        ctx.font = '90px "Press Start 2P"';
        ctx.fillStyle = 'black';ctx.fillText("Time: " + Math.round(speedTrainingTimeLeft),293+5,204+5);
        ctx.fillStyle = 'white';ctx.fillText("Time: " + Math.round(speedTrainingTimeLeft),293-5,204-5);
        ctx.font = '60px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.textAlign = "center";
        ctx.fillText(Math.round(player.dis),656+5,686+5);
        ctx.fillStyle = 'white';
        ctx.fillText(Math.round(player.dis),656-5,686-5);
        ctx.textAlign = "start";
        player.d();
        player.u();
        activeHole=false;
    }
    if(mode===4){
        activeHole=false;
        ctx.font = '90px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Battle Mode",170,230);
        ctx.fillStyle = 'white';
        ctx.fillText("Battle Mode",160,220);
        ctx.font = '55px "Press Start 2P"';
        ctx.fillStyle = 'black';
        ctx.fillText("Ranked",490+5,355);
        ctx.fillText("Unranked",445,505);
        ctx.fillText("Split Screen",335,655);
        ctx.fillStyle = 'white';
        ctx.fillText("Ranked",490-5,350-5);
        ctx.fillText("Unranked",435,500-5);
        ctx.fillText("Split Screen",325,650-5);
    }
    if(mode===4.1){

    }
    if(mode===4.2){
        
    }
    if(mode===4.3){
        player.d();
        player.u();
        enemy.d();
        enemy.u();
        fish.d();
        fish.u();
        player.c-=1;
        enemy.l-=1;
        te+=1;
        if((Math.abs(player.x)+650>200)&&(Math.abs(enemy.x)+650>200)&&te>1800&&!hf){;activeHole=true;m()}else{activeHole=false}
    }
    requestAnimationFrame(main);
}

function m(){if(te>hs+900){hf=true}if(hs>10){return}hs=te}

function colliding(obj1,obj2){
return!(obj1.x+obj1.w<obj2.x||obj2.x+obj2.w<obj1.x||
obj1.y+obj1.h<obj2.y||obj2.y+obj2.h<obj1.y)}

function startSpeedTraining(){
if(speedTrainingTimeLeft<1){endSpeedTraining();return}
speedTrainingTimeLeft-=1;setTimeout(startSpeedTraining,1000)}

function endSpeedTraining(){
    training=false
    speedTrainingTimeLeft=60
    mode=3
    canvas.style.maxWidth='';
    canvas.style.maxHeight='';
    if(player.dis>17500){localStorage.acc=Number(localStorage.acc)+2.5}
}
function startDefenceTraining(){
    if(defenceTrainingTimeLeft<1){training=false;defenceTrainingTimeLeft=30;mode=3;localStorage.def=Number(localStorage.def)+2.5;return}
    defenceTrainingTimeLeft-=1;
    setTimeout(startDefenceTraining, 1000);
}


function init(){
    document.addEventListener("keydown",function(e){
        key.set(e.key,true);
    });
    document.addEventListener("keyup",function(e){
        key.set(e.key,false);
        if(e.key=="Escape"){location.reload()}
        if(e.key==" "){if(mode===3.3||mode===2.1||mode===4.3){player.p()}}
        if(e.key=="Enter"){if(mode===3.3||mode===2.1||mode===4.3){enemy.p()}}
    });
    canvas.addEventListener('mousemove',function(e){
        const rect=canvas.getBoundingClientRect();
        mouse.x=e.clientX-rect.left;
        mouse.y=e.clientY-rect.top;
    });
    canvas.addEventListener('click',function(){
        if(mode===1){
            if(colliding(mouse,b1)){
                mode=4;
                return;
            }
            if(colliding(mouse,b2)){
                mode=2;
                return;
            }
            if(colliding(mouse,b3)){
                mode=3;
                return;
            }
        }
        if(mode===2){
            if(colliding(mouse,b8)){
                mode=2.1
                boss=1
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
            if(colliding(mouse,b9)&&Number(localStorage.bl)>1){
                mode=2.1
                boss=2
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
            if(colliding(mouse,b10)&&Number(localStorage.bl)>2){
                mode=2.1
                boss=3
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
            if(colliding(mouse,b11)&&Number(localStorage.bl)>3){
                mode=2.1
                boss=4
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
            if(colliding(mouse,b12)&&Number(localStorage.bl)>4){
                mode=2.1
                boss=5
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
            if(colliding(mouse,b13)&&Number(localStorage.bl)>5){
                mode=2.1
                boss=6
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.c();
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                te=0;
                return;
            }
        }
        if(mode===3){
            if(colliding(mouse,b4)){
                mode=3.1;
                player.x=600
                player.y=325
                blocker.x=1108;
                blocker.y=333;
                player.xv=0;
                player.yv=0;
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                setTimeout(startDefenceTraining,500);
                training=true
                return;
            }
            if(colliding(mouse,b5)){
                mode=3.2;
                fish.v=true
                player.hp2=1
                player.x=108;
                player.y=108;
                player.xv=0;
                player.yv=0;
                canvas.style.maxWidth='100%'
                canvas.style.maxHeight='100%'
                return;
            }
            if(colliding(mouse,b6)){
                mode=3.3;
                player.x=108;
                player.y=108;
                enemy.xv=3;
                enemy.yv=3;
                player.xv=0;
                player.yv=0;
                player.hp=19+Number(localStorage.hp);
                enemy.x=1108;
                enemy.y=558;
                enemy.hp=20;
                canvas.style.maxWidth='100%';
                canvas.style.maxHeight='100%';
                return;
            }
            if(colliding(mouse,b7)){
                mode=3.4
                player.x=600
                player.y=325
                player.xv=0;
                player.yv=0;
                player.dis=0;
                canvas.style.maxWidth='100%'
                canvas.style.maxHeight='100%'
                setTimeout(startSpeedTraining,500);
                training=true
                return;
            }
        }
        if(mode===4){
            if(colliding(mouse,b14)){
                mode=4.1
                player.x=108;
                player.y=108;
                enemy.x=1108;
                enemy.y=558;
                enemy.xv=0;
                enemy.yv=0;
                player.xv=0;
                player.yv=0;
                player.hp=50
                enemy.hp=50
            }
            if(colliding(mouse,b15)){
                mode=4.2
                player.x=108;
                player.y=108;
                enemy.x=1108;
                enemy.y=558;
                enemy.xv=0;
                enemy.yv=0;
                player.xv=0;
                player.yv=0;
                player.hp=50
                enemy.hp=50
            }
            if(colliding(mouse,b16)){
                mode=4.3
                player.x=108;
                player.y=108;
                enemy.x=1108;
                enemy.y=558;
                enemy.xv=0;
                enemy.yv=0;
                player.xv=0;
                player.yv=0;
                player.hp=50
                enemy.hp=50
            }
        }
    });
    
    main();
}

init();