/** One rectangle over the whole canvas. */
export const vertex = 'attribute vec2 at;void main(){gl_Position=vec4(at,0.,1.);}';

/** Silk: a few waves bent into each other, lit from the left. If `hole` has a size, a keyhole with a metal rim is cut out. All positions in canvas pixels. */
export const fragment = `
precision highp float;
uniform vec2 size,touch;
uniform float time;
uniform vec3 hole,dark,mid,shine;

float fold(vec2 p){
  float t=time*.16;
  p+=.38*vec2(sin(p.y*1.7+t*1.3),cos(p.x*1.3-t));
  p+=.24*vec2(sin(p.y*3.1-t*1.7+1.),cos(p.x*2.7+t*1.1));
  p+=.1*vec2(sin(p.y*5.7+t),cos(p.x*5.1-t*1.5+2.));
  return .55*sin(p.x*2.1+p.y*1.4)+.22*sin(p.x*4.7-p.y*2.3);
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  float alpha=1.,rim=0.,shade=1.;
  vec2 way=vec2(0.);
  if(hole.z>0.){
    vec2 q=(px-hole.xy)/hole.z;
    float ball=length(q)-1.;
    float slot=max((abs(q.x)-(.34+.2*q.y))*.96,abs(q.y-1.45)-1.3);
    float d=min(ball,slot)*hole.z;
    alpha=smoothstep(-.8,.8,d);
    float wide=min(hole.z*.13,22.);
    rim=1.-smoothstep(wide-1.,wide+1.,d);
    shade=.45+.55*smoothstep(0.,hole.z*.5,d-wide);
    way=ball<slot?normalize(q):vec2(sign(q.x),.2);
    if(alpha<.01){
      float edge=.4*smoothstep(-min(hole.z*.35,90.),0.,d);
      gl_FragColor=vec4(0.,0.,0.,edge);
      return;
    }
  }
  vec2 p=px/size.y*2.1;
  vec2 pull=p-touch/size.y*2.1;
  p+=pull*.35*exp(-dot(pull,pull)*5.);
  float e=.015,h=fold(p);
  vec3 n=normalize(vec3(h-fold(p+vec2(e,0.)),h-fold(p+vec2(0.,e)),e*1.5));
  float light=max(dot(n,normalize(vec3(-.6,-.5,.62))),0.);
  float gloss=pow(max(dot(n,normalize(vec3(-.3,-.3,.9))),0.),14.);
  vec3 color=mix(dark,mid,light*light*1.15)+shine*gloss*.32;
  color*=shade;
  float metal=.5+.5*dot(way,normalize(vec2(-.5,-.85)));
  color=mix(color,mix(vec3(.36,.13,.2),vec3(1.,.83,.8),metal*metal),rim);
  gl_FragColor=vec4(color*alpha,alpha);
}`;
