/**
 * Draws one real 3D object with studio light, without a 3D library: for every point of the canvas a ray looks for the object.
 * The background stays clear, with the shadow of the object on it. An object (objects.ts) is a piece of shader language with
 * `const float reach` (nothing of it is further from the middle), `void pose()` (called first: puts moving parts in their place),
 * `vec2 map(vec3 p)` (distance to the object and number of its material) and `Skin skin(vec3 p,float m)` (color, gloss 0 to 1, metal 0 or 1).
 * It can use `at` (scroll, 0 to 1), `time`, `touch` (pointer, -1 to 1) and `turned(p)`, which turns a point with the pointer.
 */
const start = `precision highp float;
uniform vec2 size,touch;uniform float time,at;uniform vec3 back;
struct Skin{vec3 color;float gloss;float metal;};
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec2 pick(vec2 a,vec2 b){return a.x<b.x?a:b;}
float hash(float n){return fract(sin(n*91.7)*4375.5);}
vec3 turned(vec3 p){p.xz*=turn(touch.x*.45);p.yz*=turn(-touch.y*.35);return p;}
float tube(vec3 p,float h,float r,float soft){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r-soft,h-soft);return min(max(d.x,d.y),0.)+length(max(d,0.))-soft;}
`;
const end = `
vec3 side(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
vec3 room(vec3 d){vec3 c=mix(back*.4,mix(back,vec3(1.),.6)*.75,smoothstep(-.6,.9,d.y));float a=smoothstep(.12,.2,d.y)*smoothstep(.95,.8,d.y)*smoothstep(-.8,-.7,d.x)*smoothstep(-.18,-.28,d.x);float b=smoothstep(.55,.62,d.x)*smoothstep(.86,.78,d.x)*smoothstep(-.6,-.4,d.y);return c+a*1.9+b*.75;}
float shade(vec3 p,vec3 l){float t=.06,s=1.;for(int i=0;i<22;i++){float d=map(p+l*t).x;s=min(s,5.5*d/t);t+=clamp(d*.8,.04,.24);if(s<.02||t>4.5)break;}s=clamp(s,0.,1.);return s*s*(3.-2.*s);}
void main(){pose();vec2 u=(gl_FragCoord.xy*2.-size)/size.y;vec3 o=vec3(0.,0.,7.),d=normalize(vec3(u*.31,-1.)),l=normalize(vec3(-.42,.62,1.15));
float b=dot(o,d),c=dot(o,o)-reach*reach,h=b*b-c;vec3 color=vec3(0.);float cover=0.,pixel=.62/size.y*1.3;
if(h>0.){h=sqrt(h);float t=-b-h,far=-b+h,near=1.,best=0.;vec2 hit=vec2(0.);bool found=false;
for(int i=0;i<64;i++){hit=map(o+d*t);if(hit.x<.0012){found=true;break;}float away=hit.x/(t*pixel);if(away<near){near=away;best=t;}t+=hit.x*.92;if(t>far)break;}
if(found)near=0.;else t=best;
if(near<1.){hit=map(o+d*t);vec3 p=o+d*t,n=side(p);Skin k=skin(p,hit.y);float light=max(dot(n,l),0.);if(light>0.)light*=shade(p+n*.03,l);float open=clamp(.4+.6*map(p+n*.22).x/.22,0.,1.);float rim=pow(1.-max(dot(n,-d),0.),4.);
vec3 mirror=room(reflect(d,n));vec3 round=mix(back*.5,vec3(1.),.5+.5*n.y)*.5*open;color=k.color*(round+light*.95)*(1.-k.metal*.75);color+=mirror*mix(vec3(.05+rim*.55)*k.gloss,k.color*(.85+rim*.3),k.metal)*open;color=color/(1.+max(max(color.r,color.g),color.b)*.12);cover=1.-near;}}
vec4 ground=vec4(0.);float wall=(-1.45-o.z)/d.z;vec3 w=o+d*wall;vec3 v=-w;float along=dot(v,l);if(length(v-l*along)<reach+.25){
// The shadow ends softly before the edge of the canvas.
vec2 edge=smoothstep(vec2(1.),vec2(.7),abs(gl_FragCoord.xy/size*2.-1.));ground.a=(1.-shade(w,l))*.34*edge.x*edge.y;}
gl_FragColor=mix(ground,vec4(min(pow(max(color,0.),vec3(.92)),1.),1.),cover);}`;

export const solidShader = (object: string) => start + object + end;
