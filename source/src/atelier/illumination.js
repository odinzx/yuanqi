import { geometry, sheet } from './press.js'
import { Euler, Matrix3, Matrix4 } from 'three'
import sourceLight from '../../assets/atelier/light.webp'
import sourcePrint from '../../assets/atelier/micro.webp'

export const W = 8.35,
  H = 6.68,
  CY = -0.2
export const pose = (yaw, pitch, roll) =>
  new Matrix3().setFromMatrix4(new Matrix4().makeRotationFromEuler(new Euler(pitch, yaw, roll, 'YXZ')))
export function project(p, m) {
  const q = p.clone().applyMatrix3(m)
  return [0.5 + q.x / W, 0.5 - (q.y - CY) / H, q.z]
}
const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 component;
layout(location=3) in float paint;
layout(location=4) in float leaf;
layout(location=5) in vec3 axis; 
layout(location=6) in vec3 gutter;
layout(location=7) in vec3 tangent;
uniform mat3 frame;
uniform vec4 take;
uniform float filing[7];
uniform vec2 fileMode;
uniform vec4 marks;
uniform vec2 move;
out vec3 n;
out vec4 uv;
out vec3 world;
out vec3 flag;
flat out float tint;
flat out float slot;
float bell(float x,float width){return exp(-x*x/width);}
void main(){
 float dist=abs(leaf+1.-take.x);
 float wave=take.z;
 float visible=1.-step(123.5,leaf);
 float chosen=(1.-step(.5,dist))*take.y*visible;
 float hover=(1.-step(.5,abs(leaf+1.-marks.w)))*visible;
 float stitch=max(1.-step(.5,abs(leaf+1.-marks.x)),1.-step(.5,abs(leaf+1.-marks.y)))*visible;
 float lift=chosen+.72*hover;
 vec3 p=point;
 // Edition afterword. A gather unfolds around its own spine. Keep both
 // bookbinding threads, the reader's leaf and its ribbon even in an empty file.
 if(fileMode.x>.5 && leaf<122.5){
   int id=leaf<17.5?0:leaf<36.5?1:leaf<57.5?2:leaf<74.5?3:leaf<90.5?4:leaf<106.5?5:6;
   float a=float(id==0?0:id==1?18:id==2?37:id==3?58:id==4?75:id==5?91:107);
   float w=float(id==0?18:id==1?19:id==2?21:id==3?17:16);
   float local=clamp(filing[id]*1.62-.62*(leaf-a)/(w-1.),0.,1.);
   if(local<.0001){ gl_Position=vec4(3.,3.,3.,1.); return; }
   float f=smoothstep(0.,1.,local);
   // Same position for every duplicated corner, including the foil edges.
   float x=max(0.,dot(p-gutter,axis));
   float theta=1.72*(1.-f)*x;
   float radius=theta<.001?f*x:f*x/theta;
   p+=axis*(radius*sin(theta)-x)+tangent*radius*(1.-cos(theta));
   if (theta<.001) p+=axis*(f*x-radius*sin(theta));
   hover=(1.-step(.5,abs(float(id)-fileMode.y)))*.205;
   lift+=hover;
 }
 float arc = max(0.,min(1.,component.x));
 if(leaf<123.5 && paint!=8.){
  float flutter=bell(leaf-123.*wave,90.)*move.x;
  float raise=(.405*lift+.105*stitch*marks.z+.295*flutter);
  p+=axis*raise*arc*arc;
  p.z+=raise*.33*arc;
 } else if (paint==8.){
  float s=component.x;
  float pulse=(move.x+lift*.58+take.w)*s*s;
  p+=vec3(.082*sin(s*12.+move.y*1.3),.10*cos(s*7.4+move.y*2.),.06*sin(s*5.+move.y*1.6))*pulse;
 }
 vec3 q=frame*p;
 n=frame*normal;uv=component;slot=leaf;tint=paint;world=q;flag=vec3(chosen,hover,stitch*marks.z);
 gl_Position=vec4(q.x/${W / 2},(q.y+0.2)/${H / 2},-q.z/8.,1.);
}`
const fragment = `#version 300 es
precision highp float;
in vec3 n;
in vec3 world;
in vec4 uv;
in vec3 flag;
flat in float tint;
flat in float slot;
uniform sampler2D sky;
uniform sampler2D typecase;
uniform vec2 move;
uniform vec3 glint;
out vec4 color;
float stroke(float d,float thickness) {
 float w=clamp(fwidth(d),.0004,.073);
 return 1.-smoothstep(thickness-w,thickness+w,abs(d));
}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))))-.5;}
void main() {
 vec3 a=normalize(n);
 if (!gl_FrontFacing) a=-a;
 vec3 r=reflect(vec3(0.,0.,-1.),a);
 float glow=pow(max(0.,dot(r,normalize(vec3(-.4,.8,.68)))),9.);
 float lit=clamp(.48+.54*dot(a,normalize(vec3(-.50,.85,.55))),0.,1.);
 float u=uv.x,v=uv.y;
 float shimmer=smoothstep(.2,.87,.5+.5*sin(3.6*world.x+1.3*world.y+3.5*glint.x+5.*a.x-3.*a.y));
 float grainy=grain(gl_FragCoord.xy);
 float plan=flag.x;
 float reading=min(1.,flag.x+.73*flag.y+.84*flag.z);
 vec3 c;
 vec3 vermilion=vec3(.96,.235,.075);
 vec3 foil=mix(vec3(.494,.254,.101),vec3(1.,.924,.635),clamp(lit*.74+shimmer*.52,0.,1.))+glow*.42;
 if(tint<2.5) {
  c=texture(sky,uv.zw).rgb;
  float d=min(min(u,1.-u),min(v,1.-v)*.5625);
  vec2 rect=vec2((mod(slot,12.)+.5+(u-.50)*.96)/12.,1.-(floor(slot/12.)+.5+(.50-v)*.96)/11.);
  float ink=1.-texture(typecase,rect).r;
  float border=stroke(d-.025,.0016)*.48+stroke(d-.04,.0008)*.26;
  float imprint=smoothstep(.035,.065,d)*ink;
  if(tint<.5){
   c=c*vec3(1.006,1.,.987);
   c-=imprint*.245*(.23+.77*c)+border*.16;
   c+=vec3(.038,.026,.014)*glow;
  }else if(tint<1.5){
   c=c*vec3(.91,1.035,1.05)+vec3(.012,.055,.062);
   c+=vec3(.87,.90,.79)*(.072*imprint+.22*border)+vec3(.12,.115,.103)*glow;
  }else{
   c=max(c*vec3(1.12,.8,.62),vec3(.69,.098,.031));
   c+=.33*border*foil;
  }
  c+=.016*grainy;
  c=mix(c,vermilion*(.66+.45*lit)+.07*foil,reading*(.82+.09*plan));
  c+=vec3(.036,.03,.018)*glint.y*(.6+lit);
 }else if(tint==3.||tint==7.){
  c=foil*(.89+.21*max(0.,a.z))+.12*pow(shimmer,6.);
  c=mix(c,vec3(.985,.455,.155),reading*.87);
 }else if(tint==4.) {
  c=vec3(.88,.18,.059)*(.63+.65*lit)+.18*glow;
 }else if(tint==8.) {
  float satin=.5+.5*dot(a,normalize(vec3(-.7,.6,.53)));
  float edge=stroke(min(v,1.-v)-.09,.011);
  float hem=stroke(u-.96,.0008);
  c=mix(vec3(.52,.024,.023),vec3(1.,.30,.10),clamp(satin*.9+.12*shimmer,0.,1.))+.12*glow+.032*grainy;
  c=mix(c,vec3(1.,.70,.31),edge*.54+hem*.39);
  c+=.15*reading;
 }else{
  c=mix(vec3(.67,.61,.5),vec3(1.,.999,.935),.13+.78*lit)+.07*glow+.012*grainy;
  c=mix(c,vermilion*1.08,reading*.96);
 }
 color=vec4(c,1.);
}`
let mold, sheets
function material() {
  if (!mold) {
    const { xyz, norm, tex, idx, mat, id } = geometry()
    sheets = Array.from({ length: 124 }, (_, i) => sheet(i))
    const axis = [],
      gutter = [],
      tan = [],
      spines = sheets.map((s) => s.at(-1, 0))
    for (let i of id) {
      axis.push(...sheets[Math.min(i, 123)].right.toArray())
      gutter.push(...spines[Math.min(i, 123)].toArray())
      tan.push(...sheets[Math.min(i, 123)].tan.toArray())
    }
    mold = {
      attrib: [xyz, norm, tex, mat, id, axis, gutter, tan].map((x) => new Float32Array(x)),
      indices: new Uint16Array(idx)
    }
  }
  return mold
}
const decode = (src) =>
  new Promise((resolve, reject) => {
    const a = new Image()
    a.onload = () => resolve(a)
    a.onerror = reject
    a.src = src
  })
export async function stage(canvas) {
  const ctx = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
    premultipliedAlpha: true,
    depth: true
  })
  if (!ctx) return null
  const program = ctx.createProgram()
  for (let [type, source] of [
    [ctx.VERTEX_SHADER, vertex],
    [ctx.FRAGMENT_SHADER, fragment]
  ]) {
    let x = ctx.createShader(type)
    ctx.shaderSource(x, source)
    ctx.compileShader(x)
    if (!ctx.getShaderParameter(x, ctx.COMPILE_STATUS)) throw Error(ctx.getShaderInfoLog(x))
    ctx.attachShader(program, x)
    ctx.deleteShader(x)
  }
  ctx.linkProgram(program)
  if (!ctx.getProgramParameter(program, ctx.LINK_STATUS)) throw Error(ctx.getProgramInfoLog(program))
  const maps = await Promise.all([decode(sourceLight), decode(sourcePrint)])
  if (ctx.isContextLost()) return null
  ctx.useProgram(program)
  const { attrib, indices } = material()
  const buffers = [],
    textures = []
  const upload = (target, data) => {
    const b = ctx.createBuffer()
    ctx.bindBuffer(target, b)
    ctx.bufferData(target, data, ctx.STATIC_DRAW)
    buffers.push(b)
  }
  attrib.forEach((values, i) => {
    upload(ctx.ARRAY_BUFFER, values)
    ctx.enableVertexAttribArray(i)
    ctx.vertexAttribPointer(i, [3, 3, 4, 1, 1, 3, 3, 3][i], ctx.FLOAT, false, 0, 0)
  })
  upload(ctx.ELEMENT_ARRAY_BUFFER, indices)
  const location = (key) => ctx.getUniformLocation(program, key)
  maps.forEach((source, i) => {
    let t = ctx.createTexture()
    textures.push(t)
    ctx.activeTexture(ctx.TEXTURE0 + i)
    ctx.bindTexture(ctx.TEXTURE_2D, t)
    ctx.pixelStorei(ctx.UNPACK_FLIP_Y_WEBGL, true)
    ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, ctx.RGBA, ctx.UNSIGNED_BYTE, source)
    for (let param of [ctx.TEXTURE_WRAP_S, ctx.TEXTURE_WRAP_T])
      ctx.texParameteri(ctx.TEXTURE_2D, param, ctx.CLAMP_TO_EDGE)
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR)
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR)
    ctx.uniform1i(location(i ? 'typecase' : 'sky'), i)
  })
  ctx.clearColor(0, 0, 0, 0)
  ctx.enable(ctx.DEPTH_TEST)
  ctx.depthFunc(ctx.LEQUAL)
  const [frame, take, marks, move, glint] = ['frame', 'take', 'marks', 'move', 'glint'].map(location)
  const book = location('fileMode'),
    filing = location('filing[0]')
  function draw(
    orientation,
    {
      selected = 0,
      hover = 0,
      t = 0,
      wave = 0,
      open = 0,
      from = 0,
      to = 0,
      touch = 0,
      fade = 1,
      shine = 0,
      bound = null,
      index = -1
    } = {}
  ) {
    ctx.viewport(0, 0, canvas.width, canvas.height)
    ctx.clear(ctx.COLOR_BUFFER_BIT | ctx.DEPTH_BUFFER_BIT)
    ctx.uniformMatrix3fv(frame, false, orientation.elements)
    ctx.uniform4f(take, selected, fade, wave, touch)
    ctx.uniform4f(marks, from, to, from && to ? 1 : 0, hover)
    ctx.uniform2f(move, open, t)
    ctx.uniform3f(glint, shine, open, 0)
    ctx.uniform2f(book, bound ? 1 : 0, index)
    if (bound) ctx.uniform1fv(filing, bound)
    ctx.drawElements(ctx.TRIANGLES, indices.length, ctx.UNSIGNED_SHORT, 0)
  }
  function drop() {
    for (let b of buffers) ctx.deleteBuffer(b)
    for (let t of textures) ctx.deleteTexture(t)
    ctx.deleteProgram(program)
  }
  return { draw, drop }
}
