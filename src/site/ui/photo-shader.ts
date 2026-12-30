/**
 * An effect on a photo, for LivingPhoto. It is one function in shader language, `vec3 look(vec2 p)`, that returns the color of one point.
 * `p`: the point, 0 to 1 from the top left. `at`: how far the scroll is, 0 to 1. `touch`: the pointer, like `p`; before it moves, `touch.x` is below 0.
 * Ready to use: `see` (the photo at a point), `soft` (the same, blurred), `hash`, `noise`, `cloud`.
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


export const photoShader = (look: string) => start + look + end;
