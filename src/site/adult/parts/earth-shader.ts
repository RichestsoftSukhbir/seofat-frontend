/** The earth at night as a ball. `turn` is the longitude and latitude in the middle (radians), `map` a flat map of the world. */
export const earth = `
precision highp float;
uniform vec2 size,turn;
uniform sampler2D map;
void main(){
  vec2 p=(gl_FragCoord.xy*2.-size)/min(size.x,size.y)*1.14;
  float far=length(p);
  if(far>1.){
    // The air around it
    float glow=pow(max(0.,1.-(far-1.)/.14),3.)*(.35+.4*max(0.,dot(normalize(p),vec2(-.6,.8))));
    gl_FragColor=vec4(vec3(1.,.31,.58)*glow,glow);
    return;
  }
  vec3 n=vec3(p,sqrt(1.-far*far));
  float c=cos(turn.y),s=sin(turn.y);
  vec3 q=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s);
  vec2 at=vec2(fract((turn.x+atan(q.x,q.z))/6.2831853+.5),.5-asin(clamp(q.y,-1.,1.))/3.1415927);
  vec3 photo=texture2D(map,at).rgb;
  float lights=smoothstep(.24,.62,photo.r);
  float land=dot(photo,vec3(.3,.4,.3));
  vec3 color=mix(vec3(.1,.035,.11),vec3(.78,.2,.48),smoothstep(.05,.3,land));
  color=mix(color,vec3(1.,.93,.72),lights);
  color*=.5+.7*n.z;
  float rim=pow(1.-n.z,3.);
  color+=vec3(1.,.31,.58)*rim*(.35+.55*max(0.,dot(p,vec2(-.6,.8))));
  float edge=smoothstep(1.,.992,far);
  gl_FragColor=vec4(mix(vec3(1.,.31,.58)*.45,color,edge),1.);
}`;
