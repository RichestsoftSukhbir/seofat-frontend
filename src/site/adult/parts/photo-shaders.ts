/**
 * What happens to the photo of an opening. Every effect is one function, `look`, that returns the color of one point.
 * `p`: the point, 0 to 1 from the top left. `at`: how far the scroll is, 0 to 1. `touch`: the pointer, like `p`; before it moves, `touch.x` is below 0.
 */
const start = `precision highp float;
uniform sampler2D map;uniform vec2 size,photo,middle,touch;uniform float time,at;
float hash(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float cloud(vec2 v){return noise(v)*.55+noise(v*2.1+7.)*.3+noise(v*4.3+3.)*.15;}
vec2 cover(vec2 p){float a=size.x/size.y,b=photo.x/photo.y;vec2 s=a>b?vec2(1.,b/a):vec2(a/b,1.);return p*s+middle*(1.-s);}
vec3 see(vec2 p,float blur){return texture2D(map,cover(p),blur).rgb;}
vec3 soft(vec2 p,float blur){vec2 d=vec2(size.y/size.x,1.)*.0016*exp2(max(0.,blur-1.));return blur<.05?see(p,0.):(see(p+d,blur)+see(p-d,blur)+see(p+vec2(d.x,-d.y),blur)+see(p+vec2(-d.x,d.y),blur))*.25;}
`;
const end = `
void main(){vec2 p=gl_FragCoord.xy/size;p.y=1.-p.y;gl_FragColor=vec4(look(p),1.);}`;

const effects = {
  /** Rain on a window in front of a city. The glass gets clear. */
  rain: `
vec3 drops(vec2 p,float t,float n){vec2 a=vec2(n*size.x/size.y,n*.5);vec2 g=p*a;g.y-=t*.35;vec2 id=floor(g);g.y+=hash(vec2(id.x,3.))*9.;id=floor(g);vec2 f=fract(g)-.5;float h=hash(id);
float life=t*.35+h*6.28;float x=(h-.5)*.6+sin(p.y*22.+h*9.)*.05;float y=-sin(life+sin(life+sin(life)*.5))*.38;vec2 q=(f-vec2(x,y))/vec2(1.,2.)*vec2(1.,1.);float drop=smoothstep(.085,.03,length(q*vec2(1.,1.)));
float path=smoothstep(.05,.02,abs(f.x-x))*smoothstep(y,y-.03,f.y)*smoothstep(-.5,y,f.y);vec2 r=vec2(f.x-x,fract(p.y*n*3.)-.5);float rest=smoothstep(.16,.05,length(r*vec2(2.4,.7)))*smoothstep(y,y-.03,f.y)*smoothstep(-.5,y,f.y)*step(.35,hash(id+floor(p.y*n*3.)));
float on=step(.42,h);return vec3((drop*q*2.2+rest*r*.12)*on,path*on);}
vec3 look(vec2 p){float rain=1.-at*.75;vec3 a=drops(p,time,5.),b=drops(p*1.7+3.,time*1.15,6.);
vec2 cell=p*vec2(size.x/size.y,1.)*34.;vec2 id=floor(cell);vec2 f=fract(cell)-.5;float h=hash(id);float age=fract(time*.09+h*7.);float tiny=smoothstep(.28*h,.05*h,length(f-(vec2(hash(id+3.),hash(id+9.))-.5)*.5))*step(.55,h)*smoothstep(1.,.5,age);
vec2 bend=(a.xy+b.xy*.7+f*tiny*.12)*rain;float clear=min(1.,a.z+b.z+tiny+length(bend)*14.);vec3 c=soft(p-bend,mix(4.2*(1.-at),0.,clear));return c*(1.+length(bend)*1.4);}`,

  /** A harbour: the water moves, and with the scroll the night turns into a pink morning. */
  harbour: `
vec3 look(vec2 p){float line=.665;float deep=max(0.,p.y-line)/(1.-line);float w=sin(p.y*150./(1.+deep*4.)-time*1.7+noise(vec2(p.x*7.,time*.4))*5.)*.5+noise(vec2(p.x*22.,p.y*70.-time*1.3))-.5;
vec2 q=p;q.x+=w*deep*.018;q.y+=w*deep*.012;vec3 day=see(q,0.);float l=dot(day,vec3(.3,.55,.15));vec3 night=mix(vec3(.02,.02,.09),vec3(.42,.3,.62),l*l);vec3 dawn=mix(vec3(.13,.03,.13),vec3(1.,.72,.7),l);dawn=mix(dawn,day,.22);
float up=smoothstep(0.,1.,at*1.5-p.y*.5);vec3 c=mix(night,dawn,up);c+=vec3(1.,.45,.6)*pow(max(0.,w),3.)*deep*mix(.25,.7,up);
float star=step(.9975,hash(floor(p*size/2.5)))*(1.-up)*smoothstep(.42,.05,p.y)*step(l,.75)*(.5+.5*sin(time*2.+p.x*90.));return c+star*.6;}`,

  /** A censored picture. Its squares break up into smaller ones until everything can be seen; the pointer looks behind them. */
  mosaic: `
vec3 look(vec2 p){float r=size.x/size.y;float near=touch.x<0.?0.:smoothstep(.3,.08,length((p-touch)*vec2(r,1.)));vec2 g=vec2(r,1.)*6.;float open=at*1.35+near*.8;vec3 c=vec3(0.);float edge=0.;
for(int i=0;i<5;i++){vec2 id=floor(p*g);float wait=float(i)*.17+hash(id+float(i)*7.)*.22;vec2 q=(id+.5)/g;c=see(q,3.2-float(i)*.6);c*=.9+.14*sin(time*.9+hash(id)*20.);vec2 f=fract(p*g);edge=smoothstep(0.,.03,min(min(f.x,f.y),min(1.-f.x,1.-f.y)));c*=.88+.12*edge;if(open<wait+.1)return c;g*=2.;}
return see(p,0.);}`,

  /** A dark shop. Somebody looks around with a torch; at the end the light is on. */
  torch: `
vec3 look(vec2 p){float r=size.x/size.y;vec2 way=r>1.?vec2(.68+sin(time*.5)*.2,.42+sin(time*.83)*.2):vec2(.5+sin(time*.5)*.3,.27+sin(time*.83)*.13);vec2 spot=touch.x<0.?way:touch;float d=length((p-spot)*vec2(r,1.));float wide=.24+at*1.9;
float light=smoothstep(wide,wide*.25,d);float ring=smoothstep(.05,0.,abs(d-wide*.62))*.12*(1.-at);float dust=smoothstep(.62,.8,cloud(p*vec2(r,1.)*26.+vec2(time*.12,-time*.2)))*light*.16*(1.-at);vec3 c=see(p,0.);return c*(.075+light*1.12+ring)+dust*vec3(1.,.85,.8);}`,

  /** A camera that looks for the right focus and finds it. */
  focus: `
vec3 look(vec2 p){float hunt=(1.-smoothstep(.0,.55,at))*(2.6+1.5*sin(time*.9)+.5*sin(time*2.3));vec2 off=(p-.5)*.004*hunt;vec3 c=vec3(soft(p+off,hunt).r,soft(p,hunt).g,soft(p-off,hunt).b);float grain=hash(p*size+fract(time)*91.)-.5;return c+grain*.035;}`,

  /** Beams of light that sweep over a stage and find each other. */
  stage: `
float beam(vec2 p,float x,float turn){vec2 d=p-vec2(x,-.12);float a=atan(d.x,d.y)-turn;return smoothstep(.17,.0,abs(a))*smoothstep(1.7,.0,length(d));}
vec3 look(vec2 p){float r=size.x/size.y;vec2 q=p*vec2(r,1.);float smoke=.45+.9*cloud(q*3.+vec2(time*.09,-time*.05));float s=1.-at*.8;float pull=touch.x<0.?0.:(touch.x-.5)*.35;
float a=beam(q,r*.18,.35+sin(time*.55)*.4*s+pull),b=beam(q,r*.5,sin(time*.42+2.)*.55*s+pull),c=beam(q,r*.82,-.35+sin(time*.6+4.)*.4*s+pull);vec3 f=see(p,0.);float all=a+b+c;
return f*(.3+all*1.1+at*.6)+(a*vec3(1.,.2,.5)+b*vec3(1.,.75,.8)+c*vec3(.75,.15,.6))*smoke*.5*(1.-at*.45);}`,

  /** A desert at night: stars, hot air that trembles, and sand in the wind. With the scroll the wind rests and the light comes. */
  sand: `
vec3 look(vec2 p){float r=size.x/size.y;float wind=1.-at*.85;vec2 q=p*vec2(r,1.);float hot=smoothstep(.15,.6,p.y);vec2 shake=vec2(noise(vec2(q.x*9.,q.y*26.-time*1.6))-.5,noise(vec2(q.x*13.+4.,q.y*30.-time*1.9))-.5)*.006*hot*wind;
vec3 c=see(p+shake,0.);float l=dot(c,vec3(.3,.55,.15));vec3 night=mix(vec3(.05,.02,.08),vec3(.72,.24,.4),l);c=mix(night,c,smoothstep(0.,1.,at*1.4));
float gust=cloud(vec2(q.x*1.3-time*.32,q.y*3.2+sin(q.x*2.+time*.25)*.35));float veil=smoothstep(.42,.86,gust)*smoothstep(.2,.95,p.y)*wind;c=mix(c,vec3(1.,.62,.55),veil*.34);
vec2 g=vec2(q.x*70.-time*26.,q.y*150.+sin(q.x*5.+time)*3.);float grain=step(.985,hash(floor(g)))*smoothstep(.35,1.,p.y)*wind;c+=grain*vec3(1.,.75,.6)*.42*(.4+veil);
float star=step(.9978,hash(floor(p*size/2.5)))*smoothstep(.4,.05,p.y)*(1.-at)*step(l,.5)*(.5+.5*sin(time*2.+p.x*90.));return c+star*.6;}`,

  /** Somebody stands behind smoke. The pointer and the scroll drive it away. */
  smoke: `
vec3 look(vec2 p){float r=size.x/size.y;vec2 q=p*vec2(r,1.);float near=touch.x<0.?0.:smoothstep(.42,.04,length((p-touch)*vec2(r,1.)));vec2 turn=vec2(cloud(q*1.6+vec2(0.,time*.07)),cloud(q*1.6+vec2(5.2,-time*.06)));
float thick=cloud(q*1.9+turn*1.7+vec2(time*.05,time*.09));float open=at*1.25+near*.55;float veil=smoothstep(open-.12,open+.42,thick+.12)*(1.-smoothstep(.8,1.15,at*1.25));vec3 c=see(p+(turn-.5)*.02*veil,0.);
vec3 fog=mix(vec3(.1,.03,.1),vec3(.86,.3,.5),pow(thick,1.7));float light=smoothstep(1.1,.0,length((p-vec2(.72,.35))*vec2(r,1.)));return mix(c,fog*(.45+light*.75),veil*.9);}`,

  /** A mirror ball: its dots of light travel over the picture and grow until everything is bright. */
  glitter: `
vec3 look(vec2 p){float r=size.x/size.y;vec2 q=(p-vec2(.62,-.25))*vec2(r,1.);float far=length(q);float pull=touch.x<0.?0.:(touch.x-.5)*.5;vec2 g=vec2((atan(q.x,q.y)+time*.055+pull)*15.,log(far+.12)*8.);vec2 id=floor(g);vec2 f=fract(g)-.5;float h=hash(id);
float wide=mix(.17,.5,at)+h*.1;float dot=smoothstep(wide+.13,wide-.06,max(abs(f.x),abs(f.y)*1.15));float on=step(.3-at*.3,h)*(.55+.45*sin(time*1.4+h*40.));dot*=mix(on,1.,at);
vec3 tone=mix(vec3(1.,.3,.55),vec3(1.,.88,.8),hash(id+4.));vec3 c=see(p,0.);float flash=pow(max(0.,sin(time*1.4+h*40.)),24.)*smoothstep(.09,.0,length(f))*(1.-at);return c*(.2+at*.8)+(c*1.25+.05)*tone*dot*(1.-at)*1.1+flash*vec3(1.,.9,.85)*.8;}`,
};

export type Effect = keyof typeof effects;
export const photoShader = (effect: Effect) => start + effects[effect] + end;
