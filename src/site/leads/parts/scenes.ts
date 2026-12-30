/** What happens to the photo of an opening. How an effect is written: src/site/ui/photo-shader.ts */
export const scenes = {
  /**
   * A long corridor at night. `s` is how near a point is (0 at the far end). The lamps go on from the far end to the front,
   * and lights in the color of the logo come along the floor: people on their way to you.
   */
  corridor: `
vec3 look(vec2 p){vec2 u=cover(p)-vec2(.545,.5);float s=max(abs(u.x)*1.9,abs(u.y)*2.05)+.012;float room=floor(log2(s)*2.4);float edge=exp2(room/2.4);float reach=mix(.1,1.25,smoothstep(0.,.75,at));
float on=smoothstep(reach*1.04,reach*.86,edge);float near=smoothstep(reach*.45,reach*.9,edge)*on*(1.-smoothstep(.75,.9,at));on*=1.-near*step(.62,hash(vec2(floor(time*11.),room)))*.55;
vec3 c=see(p,0.);vec3 lit=c*vec3(2.05,1.9,1.7)+c*c*.5;c=mix(c*vec3(.62,.72,.95),lit,on);
for(int i=0;i<3;i++){float k=fract(time*.085+float(i)/3.);float z=.03*exp2(k*5.4);vec2 q=u-vec2((float(i)-1.)*.05*z,z*.40);q.y*=2.6;float glow=exp(-dot(q,q)/(z*z*.006));float tail=exp(-q.x*q.x/(z*z*.004))*smoothstep(0.,-z*.8,q.y)*smoothstep(-z*2.2,-z*.4,q.y)*.28;c+=vec3(.72,.98,.24)*(glow+tail)*smoothstep(0.,.12,k)*smoothstep(1.,.8,k)*.85;}
return c;}`,

  /** People behind ribbed, frosted glass. They sway a little; the pointer wipes the glass clear, and warm light goes by. */
  frost: `
vec3 look(vec2 p){float r=size.x/size.y;vec2 q=p*vec2(r,1.);float wipe=touch.x<0.?0.:smoothstep(.34,.0,length((p-touch)*vec2(r,1.))+(cloud(q*7.)-.5)*.16);float rib=fract(q.x*15.)-.5;float grain=noise(q*190.)-.5;float ice=1.-wipe;
vec2 sway=vec2(sin(time*.55+floor(p.x*2.)*2.1)*.006,sin(time*.8+p.x*5.)*.0025)*smoothstep(.95,.35,p.y);vec2 bend=vec2(rib*.028+grain*.006,grain*.008)*ice;vec3 c=soft(p+sway+bend,mix(.4,2.6,ice));float line=smoothstep(.42,.5,abs(rib))*ice;float pass=exp(-pow((p.x+p.y*.25-fract(time*.07)*1.9+.35)*5.,2.));
return c*(1.75+pass*.9+wipe*.35)+vec3(1.,.82,.58)*pass*.045+line*(.012+c*.22);}`,
};
