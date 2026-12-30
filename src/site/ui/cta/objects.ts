/** The 3D objects of the calls to action. How one is written: solid-shader.ts. Each tells a little story with the scroll (`at`). */
export const objects = {
  /** Healthcare. Small balls fly into an open capsule, which then closes. */
  capsule: `const float reach=2.05;vec3 ball[7];float gap;mat2 lean,spin;
void pose(){gap=1.25*(1.-smoothstep(.7,.96,at));lean=turn(.62+sin(time*.5)*.05);spin=turn(time*.25+at*2.5);for(int i=0;i<7;i++){float f=float(i),k=smoothstep(f*.045,.5+f*.045,at);float a=f*2.4+time*(.25+.1*hash(f))+k*2.;float wide=mix(1.25+.5*hash(f+3.),.1+.16*hash(f),smoothstep(.3,1.,k));float high=mix((hash(f+7.)-.5)*1.7,(hash(f+5.)-.5)*.5,smoothstep(0.,.55,k));ball[i]=vec3(cos(a)*wide,high,sin(a)*wide);}}
vec3 local(vec3 p){p=turned(p);p.xy*=lean;return p;}
float cup(vec3 p,float r,float sleeve){p.y-=gap*.5;vec3 q=p;q.y-=clamp(q.y,0.,.72);return max(abs(length(q)-r+.035)-.035,-p.y-sleeve)-.008;}
vec2 map(vec3 p){p=local(p);vec2 a=vec2(cup(p,.62,.16),1.),b=vec2(cup(p*vec3(1.,-1.,1.),.665,0.),2.);vec2 r=pick(a,b);if(at<.97)for(int i=0;i<7;i++)r=pick(r,vec2(length(p-ball[i])-.13-.05*hash(float(i)+1.),3.+mod(float(i),2.)));return r;}
Skin skin(vec3 p,float m){if(m<1.5)return Skin(vec3(.028,.035,.055),1.,0.);if(m<2.5)return Skin(vec3(.94),.8,0.);if(m<3.5)return Skin(vec3(.95),.9,0.);return Skin(vec3(.03,.04,.06),1.,0.);}`,

  /** Casino. Two dice roll in and come to rest. */
  dice: `const float reach=2.6;vec3 place[2];mat2 one[2],two[2];
void pose(){float k=1.-pow(1.-clamp(at,0.,1.),2.);for(int i=0;i<2;i++){float f=float(i);place[i]=mix(vec3(1.4-f*2.7,1.1-f*.2,0.),vec3(.78-f*1.5,.42-f*.85,f*.45),k)*1.;place[i].y+=sin(time*.9+f*2.)*.05;one[i]=turn(.62+f*.95+(1.-k)*(5.+f*2.)+sin(time*.4+f)*.05);two[i]=turn(-.5+f*1.15+(1.-k)*(4.-f*7.));}}
vec3 inside(vec3 p,int i){if(i==0){p-=place[0];p.xz*=one[0];p.yz*=two[0];}else{p-=place[1];p.xz*=one[1];p.yz*=two[1];}return p;}
float box(vec3 p,float s){vec3 q=abs(p)-s+.14;return min(max(q.x,max(q.y,q.z)),0.)+length(max(q,0.))-.14;}
vec2 map(vec3 p){p=turned(p);return pick(vec2(box(inside(p,0),.66),1.),vec2(box(inside(p,1),.66),2.));}
float dot2(vec2 a,vec2 b){return smoothstep(.115,.1,length(a-b));}
float pips(vec2 q,float n){float c=0.,g=.33;q=abs(q)*sign(q.x*q.y+1e-5)==abs(q)?abs(q):vec2(abs(q.x),-abs(q.y));if(mod(n,2.)>.5)c=max(c,dot2(q,vec2(0.)));if(n>1.5)c=max(c,dot2(q,vec2(g,g)));if(n>3.5)c=max(c,dot2(q,vec2(g,-g)));if(n>5.5)c=max(c,dot2(q,vec2(g,0.)));return c;}
Skin skin(vec3 p,float m){vec3 q=turned(p);q=m<1.5?inside(q,0):inside(q,1);vec3 a=abs(q);float c=a.x>a.y&&a.x>a.z?pips(q.yz,q.x>0.?5.:2.):a.y>a.z?pips(q.xz,q.y>0.?6.:1.):pips(q.xy,q.z>0.?3.:4.);bool first=m<1.5;return Skin(mix(first?vec3(.95):vec3(.03,.035,.05),first?vec3(.03,.035,.05):vec3(.95),c),mix(1.,.3,c),0.);}`,

  /** Casino. A stack of chips; the last one lands on it. */
  chips: `const float reach=2.9;float drop;mat2 lean,flip;
void pose(){float k=smoothstep(0.,.85,at);drop=(1.-k)*1.5;flip=turn((1.-k)*9.5);lean=turn(-.72);}
vec3 base(vec3 p){p=turned(p);p.yz*=lean;p.xz*=turn(time*.12);return p;}
vec3 top(vec3 p){p=turned(p);p.y-=drop;p.yz*=lean;p.y-=.62;p.yz*=flip;p.xz*=turn(.5+time*.12);return p;}
vec2 map(vec3 p){vec3 q=base(p);vec2 r=vec2(tube(top(p),.135,1.05,.05),1.);for(int i=0;i<4;i++){float f=float(i);vec3 s=q-vec3((hash(f)-.5)*.16,.62-.285*(f+1.),(hash(f+4.)-.5)*.16);r=pick(r,vec2(tube(s,.135,1.05,.05),2.+f));}return r;}
Skin skin(vec3 p,float m){vec3 q=m<1.5?top(p):base(p);if(m>1.5)q.xz*=turn(m*1.3);float r=length(q.xz),a=atan(q.z,q.x);float dash=smoothstep(.0,.05,abs(fract(a/6.2832*8.)-.5)-.14);float edge=smoothstep(.76,.78,r);vec3 dark=m<1.5||mod(m,2.)<.5?vec3(.03,.035,.05):vec3(.55,.02,.05);vec3 c=mix(vec3(.95),dark,mix(1.,dash,edge));c=mix(c,vec3(.95),smoothstep(.03,.015,abs(r-.62)));return Skin(c,.7,0.);}`,

  /** Adult. A lock in the shape of a heart, which opens. */
  heart: `const float reach=1.95;float lift;mat2 swing,look;
void pose(){float k=smoothstep(.35,.95,at);lift=k*.4;swing=turn(-smoothstep(.55,1.,at)*.75);look=turn(-.5+sin(time*.5)*.12+(1.-smoothstep(0.,.6,at))*-2.4);}
vec3 local(vec3 p){p=turned(p);p.xz*=look;p.xy*=turn(.12);p.y+=.42;return p;}
float dot3(vec2 v){return dot(v,v);}
float heart(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(dot3(p-vec2(.25,.75)))-.35355;return sqrt(min(dot3(p-vec2(0.,1.)),dot3(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
vec2 map(vec3 p){p=local(p);float h=heart(p.xy/1.75+vec2(0.,.52))*1.75+.2;vec2 w=vec2(h,abs(p.z)-.14);float d=min(max(w.x,w.y),0.)+length(max(w,0.))-.2;vec3 q=p-vec3(.52,.72+lift,0.);q.xz*=swing;q.x+=.52;float s=q.y>.35?length(vec2(length(q.xy-vec2(0.,.35))-.52,q.z)):length(vec2(abs(q.x)-.52,q.z));s=max(s-.11,-.75-q.y);return pick(vec2(d,1.),vec2(s,2.));}
Skin skin(vec3 p,float m){if(m>1.5)return Skin(vec3(.98,.86,.76),1.,1.);vec3 q=local(p);float hole=min(length(q.xy-vec2(0.,.08))-.13,max(abs(q.x)-.05-.1*clamp(.05-q.y,0.,.4),abs(q.y+.13)-.2));float ring=smoothstep(.0,.012,hole)*smoothstep(.062,.05,hole);return Skin(mix(mix(vec3(.36,0.,.06),vec3(.98,.86,.76),ring),vec3(0.),smoothstep(.008,0.,hole)),1.-smoothstep(.008,0.,hole),ring);}`,

  /** Adult. A lipstick that turns out of its case. */
  lipstick: `const float reach=2.05;float rise;mat2 lean,spin;
void pose(){rise=mix(-.5,.42,smoothstep(.1,.85,at));lean=turn(.5+sin(time*.5)*.04);spin=turn(time*.2+at*3.);}
vec3 local(vec3 p){p=turned(p);p.xy*=lean;p.xz*=spin;p.y-=.12;return p;}
vec2 map(vec3 p){p=local(p);vec2 r=vec2(tube(p+vec3(0.,1.05,0.),.62,.5,.04),1.);r=pick(r,vec2(tube(p+vec3(0.,.4,0.),.07,.515,.03),2.));r=pick(r,vec2(tube(p+vec3(0.,.02,0.),.4,.4,.03),2.));float s=tube(p-vec3(0.,rise+.1,0.),.75,.32,.06);s=max(s,dot(p-vec3(0.,rise+.62,0.),normalize(vec3(.75,1.,0.)))-.0);return pick(r,vec2(s-.015,3.));}
Skin skin(vec3 p,float m){if(m<1.5)return Skin(vec3(.03,.02,.035),1.,0.);if(m<2.5)return Skin(vec3(.98,.84,.72),1.,1.);return Skin(vec3(.62,.01,.1),.65,0.);}`,

  /** Adult. Two strings of pearls that slide into each other. */
  pearls: `const float reach=2.35;mat2 one,two,slow;float apart;
void pose(){float k=smoothstep(0.,.9,at);apart=mix(1.12,.62,k);one=turn(.75+sin(time*.4)*.06);two=turn(-.8+sin(time*.4+1.)*.06+(1.-k)*1.6);slow=turn(time*.12+at*1.6);}
vec3 ringA(vec3 p){p.x+=apart;p.y-=.12;p.yz*=one;p.xy*=slow;return p;}
vec3 ringB(vec3 p){p.x-=apart;p.y+=.12;p.xz*=two;p.xy*=slow;return p;}
float beads(vec3 p){float far=length(vec2(length(p.xy)-.98,p.z))-.148;if(far>.2)return far;float a=atan(p.y,p.x),n=.31416;a=mod(a+n*.5,n)-n*.5;vec2 q=length(p.xy)*vec2(cos(a),sin(a));return length(vec3(q.x-.98,q.y,p.z))-.148;}
vec2 map(vec3 p){p=turned(p);return pick(vec2(beads(ringA(p)),1.),vec2(beads(ringB(p)),2.));}
Skin skin(vec3 p,float m){return Skin(m<1.5?vec3(.98,.93,.9):vec3(.05,.015,.035),1.,0.);}`,
};

export type SolidName = keyof typeof objects;
