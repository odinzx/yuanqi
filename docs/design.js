(()=>{var lc=Object.create;var Li=Object.defineProperty;var hc=Object.getOwnPropertyDescriptor;var uc=Object.getOwnPropertyNames;var fc=Object.getPrototypeOf,dc=Object.prototype.hasOwnProperty;var pc=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var mc=(r,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of uc(t))!dc.call(r,i)&&i!==e&&Li(r,i,{get:()=>t[i],enumerable:!(n=hc(t,i))||n.enumerable});return r};var _c=(r,t,e)=>(e=r!=null?lc(fc(r)):{},mc(t||!r||!r.__esModule?Li(e,"default",{value:r,enumerable:!0}):e,r));var R=(r,t=document)=>t.querySelector(r),st=(r,t=document)=>Array.from(t.querySelectorAll(r)),Re=r=>("0"+r).slice(-2),Yt=(r,t,e)=>Math.min(e,Math.max(t,r));function Ht(r,t,e){let n=r instanceof Blob?r:new Blob([r],{type:e}),i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),45e3)}function Pe(r){return new Promise((t,e)=>r.toBlob(n=>n?t(n):e(Error("无法生成 PNG，请改存矢量版。")),"image/png"))}var _n=(r,t)=>st(r).forEach(e=>e.setAttribute("aria-pressed",String(t===e)));async function gc(r={}){var t,e=r,n=typeof window=="object",i=typeof WorkerGlobalScope<"u",s=!1;if(s){let{createRequire:f}=await import("module");var o=f("file:///letterpress/")}var a=[],l="./this.program",c=(f,U)=>{throw U},h="file:///letterpress/",u="";function p(f){return e.locateFile?e.locateFile(f,u):u+f}var d,m;if(s){var g=o("fs");h.startsWith("file:")&&(u=o("path").dirname(o("url").fileURLToPath(h))+"/"),m=f=>{f=M(f)?new URL(f):f;var U=g.readFileSync(f);return U},d=async(f,U=!0)=>{f=M(f)?new URL(f):f;var $=g.readFileSync(f,U?void 0:"utf8");return $},(void 0).argv.length>1&&(l=(void 0).argv[1].replace(/\\/g,"/")),a=(void 0).argv.slice(2),c=(f,U)=>{throw(void 0).exitCode=f,U}}else if(n||i){try{u=new URL(".",h).href}catch{}i&&(m=f=>{var U=new XMLHttpRequest;return U.open("GET",f,!1),U.responseType="arraybuffer",U.send(null),new Uint8Array(U.response)}),d=async f=>{if(M(f))return new Promise(($,nt)=>{var tt=new XMLHttpRequest;tt.open("GET",f,!0),tt.responseType="arraybuffer",tt.onload=()=>{if(tt.status==200||tt.status==0&&tt.response){$(tt.response);return}nt(tt.status)},tt.onerror=nt,tt.send(null)});var U=await fetch(f,{credentials:"same-origin"});if(U.ok)return U.arrayBuffer();throw new Error(U.status+" : "+U.url)}}var b=console.log.bind(console),v=console.error.bind(console),T,w=!1,I,M=f=>f.startsWith("file://"),P,x,D,F,S,C,k,N,O,y,E,B,H,z=!1;function Y(){var f=D.buffer;e.HEAP8=F=new Int8Array(f),C=new Int16Array(f),e.HEAPU8=S=new Uint8Array(f),e.HEAPU16=k=new Uint16Array(f),e.HEAP32=N=new Int32Array(f),e.HEAPU32=O=new Uint32Array(f),e.HEAPF32=y=new Float32Array(f),E=new Float64Array(f),B=new BigInt64Array(f),H=new BigUint64Array(f)}function V(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)$s(e.preRun.shift());Ce(yi)}function q(){z=!0,Pt.__wasm_call_ctors()}function K(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)Zs(e.postRun.shift());Ce(xi)}var Z=0,rt=null;function yt(f){Z++,e.monitorRunDependencies?.(Z)}function hn(f){if(Z--,e.monitorRunDependencies?.(Z),Z==0&&rt){var U=rt;rt=null,U()}}function ot(f){e.onAbort?.(f),f="Aborted("+f+")",v(f),w=!0,f+=". Build with -sASSERTIONS for more info.";var U=new WebAssembly.RuntimeError(f);throw x?.(U),U}var Qt;function kt(){return e.locateFile?p("harfbuzz.wasm"):new URL("harfbuzz.wasm","file:///letterpress/").href}function At(f){if(f==Qt&&T)return new Uint8Array(T);if(m)return m(f);throw"both async and sync fetching of the wasm failed"}async function oe(f){if(!T)try{var U=await d(f);return new Uint8Array(U)}catch{}return At(f)}async function ae(f,U){try{var $=await oe(f),nt=await WebAssembly.instantiate($,U);return nt}catch(tt){v(`failed to asynchronously prepare wasm: ${tt}`),ot(tt)}}async function ce(f,U,$){if(!f&&!M(U)&&!s)try{var nt=fetch(U,{credentials:"same-origin"}),tt=await WebAssembly.instantiateStreaming(nt,$);return tt}catch(ht){v(`wasm streaming compile failed: ${ht}`),v("falling back to ArrayBuffer instantiation")}return ae(U,$)}function Ee(){return{env:Ii,wasi_snapshot_preview1:Ii}}async function Te(){function f(ht,mn){return Pt=ht.exports,e.wasmExports=Pt,D=Pt.memory,Y(),he=Pt.__indirect_function_table,rc(Pt),hn("wasm-instantiate"),Pt}yt("wasm-instantiate");function U(ht){return f(ht.instance)}var $=Ee();if(e.instantiateWasm)return new Promise((ht,mn)=>{e.instantiateWasm($,(ac,cc)=>{ht(f(ac,cc))})});Qt??=kt();var nt=await ce(T,Qt,$),tt=U(nt);return tt}class we{name="ExitStatus";constructor(U){this.message=`Program terminated with exit(${U})`,this.status=U}}var Ce=f=>{for(;f.length>0;)f.shift()(e)},xi=[],Zs=f=>xi.push(f),yi=[],$s=f=>yi.push(f),un=!0,Ks=f=>Ci(f),Js=()=>Pi(),js=()=>ot(""),vi=0,tr=()=>{un=!1,vi=0},le={},bi=f=>{if(f instanceof we||f=="unwind")return I;c(1,f)},Mi=()=>un||vi>0,Si=f=>{I=f,Mi()||(e.onExit?.(f),w=!0),c(f,new we(f))},er=(f,U)=>{I=f,Si(f)},nr=er,ir=()=>{if(!Mi())try{nr(I)}catch(f){bi(f)}},sr=f=>{if(!w)try{f(),ir()}catch(U){bi(U)}},rr=()=>performance.now(),or=(f,U)=>{if(le[f]&&(clearTimeout(le[f].id),delete le[f]),!U)return 0;var $=setTimeout(()=>{delete le[f],sr(()=>wi(f,rr()))},U);return le[f]={id:$,timeout_ms:U},0},ar=()=>2147483648,cr=(f,U)=>Math.ceil(f/U)*U,lr=f=>{var U=D.buffer.byteLength,$=(f-U+65535)/65536|0;try{return D.grow($),Y(),1}catch{}},hr=f=>{var U=S.length;f>>>=0;var $=ar();if(f>$)return!1;for(var nt=1;nt<=4;nt*=2){var tt=U*(1+.2/nt);tt=Math.min(tt,f+100663296);var ht=Math.min($,cr(Math.max(f,tt),65536)),mn=lr(ht);if(mn)return!0}return!1},Ai=f=>{let U=f.length;return[U%128|128,U>>7,...f]},ur={i:127,p:127,j:126,f:125,d:124,e:111},Ei=f=>Ai(Array.from(f,U=>{var $=ur[U];return $})),fr=(f,U)=>{var $=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Ai([1,96,...Ei(U.slice(1)),...Ei(U[0]==="v"?"":U[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),nt=new WebAssembly.Module($),tt=new WebAssembly.Instance(nt,{e:{f}}),ht=tt.exports.f;return ht},he,Ti=f=>he.get(f),dr=(f,U)=>{if(zt)for(var $=f;$<f+U;$++){var nt=Ti($);nt&&zt.set(nt,$)}},zt,pr=f=>(zt||(zt=new WeakMap,dr(0,he.length)),zt.get(f)||0),fn=[],mr=()=>fn.length?fn.pop():he.grow(1),dn=(f,U)=>he.set(f,U),_r=(f,U)=>{var $=pr(f);if($)return $;var nt=mr();try{dn(nt,f)}catch(ht){if(!(ht instanceof TypeError))throw ht;var tt=fr(f,U);dn(nt,tt)}return zt.set(f,nt),nt},gr=f=>{zt.delete(Ti(f)),dn(f,null),fn.push(f)},xr=f=>Ri(f);e.noExitRuntime&&(un=e.noExitRuntime),e.print&&(b=e.print),e.printErr&&(v=e.printErr),e.wasmBinary&&(T=e.wasmBinary),e.arguments&&(a=e.arguments),e.thisProgram&&(l=e.thisProgram),e.wasmExports=Pt,e.stackSave=Js,e.stackRestore=Ks,e.stackAlloc=xr,e.addFunction=_r,e.removeFunction=gr;var yr,vr,br,Mr,Sr,Ar,Er,Tr,wr,Cr,Rr,Pr,Ir,Lr,Dr,Ur,Fr,Nr,Or,Br,kr,zr,Hr,Vr,Gr,Wr,Xr,qr,Qr,Yr,Zr,$r,Kr,Jr,jr,to,eo,no,io,so,ro,oo,ao,co,lo,ho,uo,fo,po,mo,_o,go,xo,yo,vo,bo,Mo,So,Ao,Eo,To,wo,Co,Ro,Po,Io,Lo,Do,Uo,Fo,No,Oo,Bo,ko,zo,Ho,Vo,Go,Wo,Xo,qo,Qo,Yo,Zo,$o,Ko,Jo,jo,ta,ea,na,ia,sa,ra,oa,aa,ca,la,ha,ua,fa,da,pa,ma,_a,ga,xa,ya,va,ba,Ma,Sa,Aa,Ea,Ta,wa,Ca,Ra,Pa,Ia,La,Da,Ua,Fa,Na,Oa,Ba,ka,za,Ha,Va,Ga,Wa,Xa,qa,Qa,Ya,Za,$a,Ka,Ja,ja,tc,ec,nc,ic,sc,wi,Ci,Ri,Pi;function rc(f){e._hb_blob_create=yr=f.hb_blob_create,e._hb_blob_destroy=vr=f.hb_blob_destroy,e._hb_blob_get_length=br=f.hb_blob_get_length,e._hb_blob_get_data=Mr=f.hb_blob_get_data,e._hb_buffer_serialize=Sr=f.hb_buffer_serialize,e._hb_buffer_create=Ar=f.hb_buffer_create,e._hb_buffer_reset=Er=f.hb_buffer_reset,e._hb_buffer_reference=Tr=f.hb_buffer_reference,e._hb_buffer_destroy=wr=f.hb_buffer_destroy,e._hb_buffer_get_content_type=Cr=f.hb_buffer_get_content_type,e._hb_buffer_set_direction=Rr=f.hb_buffer_set_direction,e._hb_buffer_set_script=Pr=f.hb_buffer_set_script,e._hb_buffer_set_language=Ir=f.hb_buffer_set_language,e._hb_buffer_set_flags=Lr=f.hb_buffer_set_flags,e._hb_buffer_set_cluster_level=Dr=f.hb_buffer_set_cluster_level,e._hb_buffer_clear_contents=Ur=f.hb_buffer_clear_contents,e._hb_buffer_add=Fr=f.hb_buffer_add,e._hb_buffer_get_length=Nr=f.hb_buffer_get_length,e._hb_buffer_get_glyph_infos=Or=f.hb_buffer_get_glyph_infos,e._hb_buffer_get_glyph_positions=Br=f.hb_buffer_get_glyph_positions,e._hb_glyph_info_get_glyph_flags=kr=f.hb_glyph_info_get_glyph_flags,e._hb_buffer_guess_segment_properties=zr=f.hb_buffer_guess_segment_properties,e._hb_buffer_add_utf8=Hr=f.hb_buffer_add_utf8,e._hb_buffer_add_utf16=Vr=f.hb_buffer_add_utf16,e._hb_buffer_add_codepoints=Gr=f.hb_buffer_add_codepoints,e._hb_buffer_set_message_func=Wr=f.hb_buffer_set_message_func,e._hb_language_from_string=Xr=f.hb_language_from_string,e._hb_language_to_string=qr=f.hb_language_to_string,e._hb_script_from_string=Qr=f.hb_script_from_string,e._hb_version=Yr=f.hb_version,e._hb_version_string=Zr=f.hb_version_string,e._hb_feature_from_string=$r=f.hb_feature_from_string,e._hb_feature_to_string=Kr=f.hb_feature_to_string,e._hb_variation_from_string=Jr=f.hb_variation_from_string,e._hb_variation_to_string=jr=f.hb_variation_to_string,e._malloc=to=f.malloc,e._free=eo=f.free,e._hb_draw_funcs_set_move_to_func=no=f.hb_draw_funcs_set_move_to_func,e._hb_draw_funcs_set_line_to_func=io=f.hb_draw_funcs_set_line_to_func,e._hb_draw_funcs_set_quadratic_to_func=so=f.hb_draw_funcs_set_quadratic_to_func,e._hb_draw_funcs_set_cubic_to_func=ro=f.hb_draw_funcs_set_cubic_to_func,e._hb_draw_funcs_set_close_path_func=oo=f.hb_draw_funcs_set_close_path_func,e._hb_draw_funcs_create=ao=f.hb_draw_funcs_create,e._hb_draw_funcs_destroy=co=f.hb_draw_funcs_destroy,e._hb_face_create=lo=f.hb_face_create,e._hb_face_reference=ho=f.hb_face_reference,e._hb_face_destroy=uo=f.hb_face_destroy,e._hb_face_reference_table=fo=f.hb_face_reference_table,e._hb_face_get_upem=po=f.hb_face_get_upem,e._hb_face_collect_unicodes=mo=f.hb_face_collect_unicodes,e._hb_font_funcs_create=_o=f.hb_font_funcs_create,e._hb_font_funcs_destroy=go=f.hb_font_funcs_destroy,e._hb_font_funcs_set_font_h_extents_func=xo=f.hb_font_funcs_set_font_h_extents_func,e._hb_font_funcs_set_font_v_extents_func=yo=f.hb_font_funcs_set_font_v_extents_func,e._hb_font_funcs_set_nominal_glyph_func=vo=f.hb_font_funcs_set_nominal_glyph_func,e._hb_font_funcs_set_nominal_glyphs_func=bo=f.hb_font_funcs_set_nominal_glyphs_func,e._hb_font_funcs_set_variation_glyph_func=Mo=f.hb_font_funcs_set_variation_glyph_func,e._hb_font_funcs_set_glyph_h_advance_func=So=f.hb_font_funcs_set_glyph_h_advance_func,e._hb_font_funcs_set_glyph_v_advance_func=Ao=f.hb_font_funcs_set_glyph_v_advance_func,e._hb_font_funcs_set_glyph_h_advances_func=Eo=f.hb_font_funcs_set_glyph_h_advances_func,e._hb_font_funcs_set_glyph_v_advances_func=To=f.hb_font_funcs_set_glyph_v_advances_func,e._hb_font_funcs_set_glyph_h_origin_func=wo=f.hb_font_funcs_set_glyph_h_origin_func,e._hb_font_funcs_set_glyph_v_origin_func=Co=f.hb_font_funcs_set_glyph_v_origin_func,e._hb_font_funcs_set_glyph_h_kerning_func=Ro=f.hb_font_funcs_set_glyph_h_kerning_func,e._hb_font_funcs_set_glyph_extents_func=Po=f.hb_font_funcs_set_glyph_extents_func,e._hb_font_funcs_set_glyph_name_func=Io=f.hb_font_funcs_set_glyph_name_func,e._hb_font_funcs_set_glyph_from_name_func=Lo=f.hb_font_funcs_set_glyph_from_name_func,e._hb_font_get_h_extents=Do=f.hb_font_get_h_extents,e._hb_font_get_v_extents=Uo=f.hb_font_get_v_extents,e._hb_font_get_glyph=Fo=f.hb_font_get_glyph,e._hb_font_get_nominal_glyph=No=f.hb_font_get_nominal_glyph,e._hb_font_get_variation_glyph=Oo=f.hb_font_get_variation_glyph,e._hb_font_get_glyph_h_advance=Bo=f.hb_font_get_glyph_h_advance,e._hb_font_get_glyph_v_advance=ko=f.hb_font_get_glyph_v_advance,e._hb_font_get_glyph_h_origin=zo=f.hb_font_get_glyph_h_origin,e._hb_font_get_glyph_v_origin=Ho=f.hb_font_get_glyph_v_origin,e._hb_font_get_glyph_extents=Vo=f.hb_font_get_glyph_extents,e._hb_font_get_glyph_from_name=Go=f.hb_font_get_glyph_from_name,e._hb_font_draw_glyph_or_fail=Wo=f.hb_font_draw_glyph_or_fail,e._hb_font_paint_glyph_or_fail=Xo=f.hb_font_paint_glyph_or_fail,e._hb_font_draw_glyph=qo=f.hb_font_draw_glyph,e._hb_font_paint_glyph=Qo=f.hb_font_paint_glyph,e._hb_font_glyph_to_string=Yo=f.hb_font_glyph_to_string,e._hb_font_create=Zo=f.hb_font_create,e._hb_font_set_variations=$o=f.hb_font_set_variations,e._hb_font_create_sub_font=Ko=f.hb_font_create_sub_font,e._hb_font_reference=Jo=f.hb_font_reference,e._hb_font_destroy=jo=f.hb_font_destroy,e._hb_font_get_face=ta=f.hb_font_get_face,e._hb_font_set_funcs=ea=f.hb_font_set_funcs,e._hb_font_set_scale=na=f.hb_font_set_scale,e._hb_ot_color_has_palettes=ia=f.hb_ot_color_has_palettes,e._hb_ot_color_palette_get_count=sa=f.hb_ot_color_palette_get_count,e._hb_ot_color_palette_get_name_id=ra=f.hb_ot_color_palette_get_name_id,e._hb_ot_color_palette_color_get_name_id=oa=f.hb_ot_color_palette_color_get_name_id,e._hb_ot_color_palette_get_flags=aa=f.hb_ot_color_palette_get_flags,e._hb_ot_color_palette_get_colors=ca=f.hb_ot_color_palette_get_colors,e._hb_ot_color_has_layers=la=f.hb_ot_color_has_layers,e._hb_ot_color_has_paint=ha=f.hb_ot_color_has_paint,e._hb_ot_color_glyph_has_paint=ua=f.hb_ot_color_glyph_has_paint,e._hb_ot_color_glyph_get_layers=fa=f.hb_ot_color_glyph_get_layers,e._hb_ot_color_has_png=da=f.hb_ot_color_has_png,e._hb_ot_color_glyph_reference_png=pa=f.hb_ot_color_glyph_reference_png,e._hb_ot_layout_get_glyph_class=ma=f.hb_ot_layout_get_glyph_class,e._hb_ot_layout_get_ligature_carets=_a=f.hb_ot_layout_get_ligature_carets,e._hb_ot_layout_table_get_script_tags=ga=f.hb_ot_layout_table_get_script_tags,e._hb_ot_layout_table_get_feature_tags=xa=f.hb_ot_layout_table_get_feature_tags,e._hb_ot_layout_script_get_language_tags=ya=f.hb_ot_layout_script_get_language_tags,e._hb_ot_layout_language_get_feature_tags=va=f.hb_ot_layout_language_get_feature_tags,e._hb_ot_layout_feature_get_lookups=ba=f.hb_ot_layout_feature_get_lookups,e._hb_ot_layout_feature_get_name_ids=Ma=f.hb_ot_layout_feature_get_name_ids,e._hb_ot_metrics_get_position_with_fallback=Sa=f.hb_ot_metrics_get_position_with_fallback,e._hb_ot_layout_lookup_get_optical_bound=Aa=f.hb_ot_layout_lookup_get_optical_bound,e._hb_ot_tags_from_script_and_language=Ea=f.hb_ot_tags_from_script_and_language,e._hb_ot_metrics_get_position=Ta=f.hb_ot_metrics_get_position,e._hb_ot_metrics_get_variation=wa=f.hb_ot_metrics_get_variation,e._hb_ot_metrics_get_x_variation=Ca=f.hb_ot_metrics_get_x_variation,e._hb_ot_metrics_get_y_variation=Ra=f.hb_ot_metrics_get_y_variation,e._hb_ot_name_list_names=Pa=f.hb_ot_name_list_names,e._hb_ot_name_get_utf16=Ia=f.hb_ot_name_get_utf16,e._hb_set_create=La=f.hb_set_create,e._hb_set_destroy=Da=f.hb_set_destroy,e._hb_ot_tag_to_script=Ua=f.hb_ot_tag_to_script,e._hb_ot_tag_to_language=Fa=f.hb_ot_tag_to_language,e._hb_ot_tags_to_script_and_language=Na=f.hb_ot_tags_to_script_and_language,e._hb_ot_var_get_axis_infos=Oa=f.hb_ot_var_get_axis_infos,e._hb_paint_funcs_set_push_transform_func=Ba=f.hb_paint_funcs_set_push_transform_func,e._hb_paint_funcs_set_pop_transform_func=ka=f.hb_paint_funcs_set_pop_transform_func,e._hb_paint_funcs_set_color_glyph_func=za=f.hb_paint_funcs_set_color_glyph_func,e._hb_paint_funcs_set_push_clip_glyph_func=Ha=f.hb_paint_funcs_set_push_clip_glyph_func,e._hb_paint_funcs_set_push_clip_rectangle_func=Va=f.hb_paint_funcs_set_push_clip_rectangle_func,e._hb_paint_funcs_set_pop_clip_func=Ga=f.hb_paint_funcs_set_pop_clip_func,e._hb_paint_funcs_set_color_func=Wa=f.hb_paint_funcs_set_color_func,e._hb_paint_funcs_set_image_func=Xa=f.hb_paint_funcs_set_image_func,e._hb_paint_funcs_set_linear_gradient_func=qa=f.hb_paint_funcs_set_linear_gradient_func,e._hb_paint_funcs_set_radial_gradient_func=Qa=f.hb_paint_funcs_set_radial_gradient_func,e._hb_paint_funcs_set_sweep_gradient_func=Ya=f.hb_paint_funcs_set_sweep_gradient_func,e._hb_paint_funcs_set_push_group_func=Za=f.hb_paint_funcs_set_push_group_func,e._hb_paint_funcs_set_pop_group_func=$a=f.hb_paint_funcs_set_pop_group_func,e._hb_paint_funcs_set_custom_palette_color_func=Ka=f.hb_paint_funcs_set_custom_palette_color_func,e._hb_paint_funcs_create=Ja=f.hb_paint_funcs_create,e._hb_paint_funcs_destroy=ja=f.hb_paint_funcs_destroy,e._hb_color_line_get_color_stops=tc=f.hb_color_line_get_color_stops,e._hb_color_line_get_extend=ec=f.hb_color_line_get_extend,e._hb_set_get_population=nc=f.hb_set_get_population,e._hb_set_next_many=ic=f.hb_set_next_many,e._hb_shape=sc=f.hb_shape,wi=f._emscripten_timeout,Ci=f._emscripten_stack_restore,Ri=f._emscripten_stack_alloc,Pi=f.emscripten_stack_get_current}var Ii={_abort_js:js,_emscripten_runtime_keepalive_clear:tr,_setitimer_js:or,emscripten_resize_heap:hr,proc_exit:Si},Pt=await Te();function pn(){if(Z>0){rt=pn;return}if(V(),Z>0){rt=pn;return}function f(){e.calledRun=!0,!w&&(q(),P?.(e),e.onRuntimeInitialized?.(),K())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),f()},1)):f()}function oc(){if(e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()()}return oc(),pn(),z?t=e:t=new Promise((f,U)=>{P=f,x=U}),t}var Di=gc;var _,A,Fi,xc=new TextDecoder("utf8"),yc=new TextEncoder,Ni=new FinalizationRegistry(r=>{r()});function gn(r,t){let e=r.ptr;Ni.register(r,()=>t(e))}function vc(r){_=r,A=_.wasmExports,Fi=_.addFunction(t=>{A.free(t)},"vi")}function X(r){return(r.charCodeAt(0)&255)<<24|(r.charCodeAt(1)&255)<<16|(r.charCodeAt(2)&255)<<8|(r.charCodeAt(3)&255)<<0}function Vt(r){return String.fromCharCode(r>>24&255,r>>16&255,r>>8&255,r>>0&255)}function De(r,t){let e;return t==null?e=_.HEAPU8.indexOf(0,r):e=r+t,xc.decode(_.HEAPU8.subarray(r,e))}function bc(r,t){let e=r/2+t;return String.fromCharCode(..._.HEAPU16.subarray(r/2,e))}function xn(r){let t=A.malloc(r.length+1);for(let e=0;e<r.length;++e){let n=r.charCodeAt(e);if(n>127)throw new Error("Expected ASCII text");_.HEAPU8[t+e]=n}return _.HEAPU8[t+r.length]=0,{ptr:t,length:r.length,free:function(){A.free(t)}}}function Mc(r){let t=A.malloc(r.length);return yc.encodeInto(r,_.HEAPU8.subarray(t,t+r.length)),{ptr:t,length:r.length,free:function(){A.free(t)}}}function Sc(r){return De(A.hb_language_to_string(r))}function Ac(r){let t=xn(r),e=A.hb_language_from_string(t.ptr,-1);return t.free(),e}function Ec(r){let t=A.hb_set_get_population(r),e=A.malloc(t<<2),n=e>>2;return A.hb_set_next_many(r,-1,e,t),_.HEAPU32.subarray(n,n+t)}var Le=[void 0],Oi=[];function Et(r){if(r===void 0)return 0;let t=Oi.pop()??Le.length;return Le[t]=r,t}function vt(r){return Le[r]}function fe(r){r!==0&&(Le[r]=void 0,Oi.push(r))}function Tc(r){return{red:r>>8&255,green:r>>16&255,blue:r>>24&255,alpha:r&255}}function Ui(r){return(r.red<<8|r.green<<16|r.blue<<24|r.alpha)>>>0}var Bi=class{constructor(r){let t=r instanceof Uint8Array?r:new Uint8Array(r),e=A.malloc(t.byteLength);_.HEAPU8.set(t,e),this.ptr=A.hb_blob_create(e,t.byteLength,2,e,Fi),gn(this,A.hb_blob_destroy)}},ue=65535;var yn=class{constructor(r,t=0){typeof r=="number"?this.ptr=A.hb_face_reference(r):this.ptr=A.hb_face_create(r.ptr,t),this.upem=A.hb_face_get_upem(this.ptr),gn(this,A.hb_face_destroy)}referenceTable(r){let t=A.hb_face_reference_table(this.ptr,X(r)),e=A.hb_blob_get_length(t);if(!e)return;let n=A.hb_blob_get_data(t,0);return _.HEAPU8.subarray(n,n+e)}getAxisInfos(){let r=_.stackSave(),t=_.stackAlloc(2048),e=_.stackAlloc(4);_.HEAPU32[e/4]=64,A.hb_ot_var_get_axis_infos(this.ptr,0,e,t);let n={};return Array.from({length:_.HEAPU32[e/4]}).forEach((i,s)=>{let o={axisIndex:_.HEAPU32[t/4+s*8],tag:Vt(_.HEAPU32[t/4+s*8+1]),nameId:_.HEAPU32[t/4+s*8+2],flags:_.HEAPU32[t/4+s*8+3],min:_.HEAPF32[t/4+s*8+4],default:_.HEAPF32[t/4+s*8+5],max:_.HEAPF32[t/4+s*8+6]};n[o.tag]=o}),_.stackRestore(r),n}collectUnicodes(){let r=A.hb_set_create();A.hb_face_collect_unicodes(this.ptr,r);let t=Ec(r);return A.hb_set_destroy(r),t}getTableScriptTags(r){let t=_.stackSave(),e=X(r),n=0,i=128,s=_.stackAlloc(4),o=_.stackAlloc(512),a=[];for(;i==128;){_.HEAPU32[s/4]=i,A.hb_ot_layout_table_get_script_tags(this.ptr,e,n,s,o),i=_.HEAPU32[s/4];let l=_.HEAPU32.subarray(o/4,o/4+i);a.push(...Array.from(l).map(Vt)),n+=i}return _.stackRestore(t),a}getTableFeatureTags(r){let t=_.stackSave(),e=X(r),n=0,i=128,s=_.stackAlloc(4),o=_.stackAlloc(512),a=[];for(;i==128;){_.HEAPU32[s/4]=i,A.hb_ot_layout_table_get_feature_tags(this.ptr,e,n,s,o),i=_.HEAPU32[s/4];let l=_.HEAPU32.subarray(o/4,o/4+i);a.push(...Array.from(l).map(Vt)),n+=i}return _.stackRestore(t),a}getScriptLanguageTags(r,t){let e=_.stackSave(),n=X(r),i=0,s=128,o=_.stackAlloc(4),a=_.stackAlloc(512),l=[];for(;s==128;){_.HEAPU32[o/4]=s,A.hb_ot_layout_script_get_language_tags(this.ptr,n,t,i,o,a),s=_.HEAPU32[o/4];let c=_.HEAPU32.subarray(a/4,a/4+s);l.push(...Array.from(c).map(Vt)),i+=s}return _.stackRestore(e),l}getLanguageFeatureTags(r,t,e){let n=_.stackSave(),i=X(r),s=0,o=128,a=_.stackAlloc(4),l=_.stackAlloc(512),c=[];for(;o==128;){_.HEAPU32[a/4]=o,A.hb_ot_layout_language_get_feature_tags(this.ptr,i,t,e,s,a,l),o=_.HEAPU32[a/4];let h=_.HEAPU32.subarray(l/4,l/4+o);c.push(...Array.from(h).map(Vt)),s+=o}return _.stackRestore(n),c}getFeatureLookups(r,t){let e=_.stackSave(),n=X(r),i=0,s=128,o=_.stackAlloc(4),a=_.stackAlloc(512),l=[];for(;s==128;){_.HEAPU32[o/4]=s,A.hb_ot_layout_feature_get_lookups(this.ptr,n,t,i,o,a),s=_.HEAPU32[o/4];let c=_.HEAPU32.subarray(a/4,a/4+s);l.push(...Array.from(c)),i+=s}return _.stackRestore(e),l}getGlyphClass(r){return A.hb_ot_layout_get_glyph_class(this.ptr,r)}listNames(){let r=_.stackSave(),t=_.stackAlloc(4),e=A.hb_ot_name_list_names(this.ptr,t),n=_.HEAPU32[t/4],i=[];for(let s=0;s<n;s++)i.push({nameId:_.HEAPU32[e/4+s*3],language:Sc(_.HEAPU32[e/4+s*3+2])});return _.stackRestore(r),i}getName(r,t){let e=_.stackSave(),n=Ac(t),i=A.hb_ot_name_get_utf16(this.ptr,r,n,0,0)+1,s=_.stackAlloc(4),o=A.malloc(i*2);_.HEAPU32[s/4]=i,A.hb_ot_name_get_utf16(this.ptr,r,n,s,o);let a=bc(o,i-1);return A.free(o),_.stackRestore(e),a}getFeatureNameIds(r,t){let e=_.stackSave(),n=X(r),i=_.stackAlloc(4),s=_.stackAlloc(4),o=_.stackAlloc(4),a=_.stackAlloc(4),l=_.stackAlloc(4),c=A.hb_ot_layout_feature_get_name_ids(this.ptr,n,t,i,s,o,a,l),h;if(c){let u=_.HEAPU32[i/4],p=_.HEAPU32[s/4],d=_.HEAPU32[o/4],m=_.HEAPU32[a/4],g=_.HEAPU32[l/4];h={paramUiLabelNameIds:Array.from({length:m},(b,v)=>g+v)},u!=ue&&(h.uiLabelNameId=u),p!=ue&&(h.uiTooltipTextNameId=p),d!=ue&&(h.sampleTextNameId=d)}return _.stackRestore(e),h}hasColorPalettes(){return!!A.hb_ot_color_has_palettes(this.ptr)}getColorPalettes(){let r=A.hb_ot_color_palette_get_count(this.ptr),t=[],e=_.stackSave(),n=_.stackAlloc(4),i=_.stackAlloc(512);for(let s=0;s<r;s++){let o=[],a=0,l=128;for(;l===128;){_.HEAPU32[n/4]=l,A.hb_ot_color_palette_get_colors(this.ptr,s,a,n,i),l=_.HEAPU32[n/4];for(let u=0;u<l;u++){let p=Tc(_.HEAPU32[i/4+u]),d=A.hb_ot_color_palette_color_get_name_id(this.ptr,a+u);d!=ue&&(p.nameId=d),o.push(p)}a+=l}let c={colors:o,flags:A.hb_ot_color_palette_get_flags(this.ptr,s)},h=A.hb_ot_color_palette_get_name_id(this.ptr,s);h!=ue&&(c.nameId=h),t.push(c)}return _.stackRestore(e),t}hasColorLayers(){return!!A.hb_ot_color_has_layers(this.ptr)}getGlyphColorLayers(r){let t=[],e=_.stackSave(),n=_.stackAlloc(4),i=_.stackAlloc(1024),s=0,o=128;for(;o===128;){_.HEAPU32[n/4]=o,A.hb_ot_color_glyph_get_layers(this.ptr,r,s,n,i),o=_.HEAPU32[n/4];for(let a=0;a<o;a++){let l=i/4+a*2,c={glyph:_.HEAPU32[l]},h=_.HEAPU32[l+1];h!=65535&&(c.colorIndex=h),t.push(c)}s+=o}return _.stackRestore(e),t}hasColorPaint(){return!!A.hb_ot_color_has_paint(this.ptr)}glyphHasColorPaint(r){return!!A.hb_ot_color_glyph_has_paint(this.ptr,r)}hasColorPng(){return!!A.hb_ot_color_has_png(this.ptr)}},ki=class{constructor(){this.funcPtrs=[],this.userDataPtrs=[],this.ptr=A.hb_draw_funcs_create();let r=this.ptr,t=this.funcPtrs,e=this.userDataPtrs;Ni.register(this,()=>{A.hb_draw_funcs_destroy(r);for(let n of t)_.removeFunction(n);for(let n of e)fe(n)})}setMoveToFunc(r,t){let e=Et(t);this.userDataPtrs.push(e);let n=_.addFunction((i,s,o,a,l,c)=>{r(a,l,vt(s),vt(c))},"viiiffi");this.funcPtrs.push(n),A.hb_draw_funcs_set_move_to_func(this.ptr,n,e,0)}setLineToFunc(r,t){let e=Et(t);this.userDataPtrs.push(e);let n=_.addFunction((i,s,o,a,l,c)=>{r(a,l,vt(s),vt(c))},"viiiffi");this.funcPtrs.push(n),A.hb_draw_funcs_set_line_to_func(this.ptr,n,e,0)}setQuadraticToFunc(r,t){let e=Et(t);this.userDataPtrs.push(e);let n=_.addFunction((i,s,o,a,l,c,h,u)=>{r(a,l,c,h,vt(s),vt(u))},"viiiffffi");this.funcPtrs.push(n),A.hb_draw_funcs_set_quadratic_to_func(this.ptr,n,e,0)}setCubicToFunc(r,t){let e=Et(t);this.userDataPtrs.push(e);let n=_.addFunction((i,s,o,a,l,c,h,u,p,d)=>{r(a,l,c,h,u,p,vt(s),vt(d))},"viiiffffffi");this.funcPtrs.push(n),A.hb_draw_funcs_set_cubic_to_func(this.ptr,n,e,0)}setClosePathFunc(r,t){let e=Et(t);this.userDataPtrs.push(e);let n=_.addFunction((i,s,o,a)=>{r(vt(s),vt(a))},"viiii");this.funcPtrs.push(n),A.hb_draw_funcs_set_close_path_func(this.ptr,n,e,0)}},Wf={HORIZONTAL_ASCENDER:X("hasc"),HORIZONTAL_DESCENDER:X("hdsc"),HORIZONTAL_LINE_GAP:X("hlgp"),HORIZONTAL_CLIPPING_ASCENT:X("hcla"),HORIZONTAL_CLIPPING_DESCENT:X("hcld"),VERTICAL_ASCENDER:X("vasc"),VERTICAL_DESCENDER:X("vdsc"),VERTICAL_LINE_GAP:X("vlgp"),HORIZONTAL_CARET_RISE:X("hcrs"),HORIZONTAL_CARET_RUN:X("hcrn"),HORIZONTAL_CARET_OFFSET:X("hcof"),VERTICAL_CARET_RISE:X("vcrs"),VERTICAL_CARET_RUN:X("vcrn"),VERTICAL_CARET_OFFSET:X("vcof"),X_HEIGHT:X("xhgt"),CAP_HEIGHT:X("cpht"),SUBSCRIPT_EM_X_SIZE:X("sbxs"),SUBSCRIPT_EM_Y_SIZE:X("sbys"),SUBSCRIPT_EM_X_OFFSET:X("sbxo"),SUBSCRIPT_EM_Y_OFFSET:X("sbyo"),SUPERSCRIPT_EM_X_SIZE:X("spxs"),SUPERSCRIPT_EM_Y_SIZE:X("spys"),SUPERSCRIPT_EM_X_OFFSET:X("spxo"),SUPERSCRIPT_EM_Y_OFFSET:X("spyo"),STRIKEOUT_SIZE:X("strs"),STRIKEOUT_OFFSET:X("stro"),UNDERLINE_SIZE:X("unds"),UNDERLINE_OFFSET:X("undo")},It;function wc(){return It||(It=new ki,It.setMoveToFunc((r,t,e)=>{e.push(`M${r},${t}`)}),It.setLineToFunc((r,t,e)=>{e.push(`L${r},${t}`)}),It.setCubicToFunc((r,t,e,n,i,s,o)=>{o.push(`C${r},${t} ${e},${n} ${i},${s}`)}),It.setQuadraticToFunc((r,t,e,n,i)=>{i.push(`Q${r},${t} ${e},${n}`)}),It.setClosePathFunc(r=>{r.push("Z")})),It}var Lt;function Cc(){return Lt||(Lt=new ki,Lt.setMoveToFunc((r,t,e)=>{e.push({type:"M",values:[r,t]})}),Lt.setLineToFunc((r,t,e)=>{e.push({type:"L",values:[r,t]})}),Lt.setCubicToFunc((r,t,e,n,i,s,o)=>{o.push({type:"C",values:[r,t,e,n,i,s]})}),Lt.setQuadraticToFunc((r,t,e,n,i)=>{i.push({type:"Q",values:[r,t,e,n]})}),Lt.setClosePathFunc(r=>{r.push({type:"Z",values:[]})})),Lt}var zi=class Hi{constructor(t){typeof t=="number"?this.ptr=A.hb_font_reference(t):(this.ptr=A.hb_font_create(t.ptr),this._face=t),gn(this,A.hb_font_destroy)}get face(){return this._face||(this._face=new yn(A.hb_font_get_face(this.ptr))),this._face}subFont(){return new Hi(A.hb_font_create_sub_font(this.ptr))}hExtents(){let t=_.stackSave(),e=_.stackAlloc(48);A.hb_font_get_h_extents(this.ptr,e);let n={ascender:_.HEAP32[e/4],descender:_.HEAP32[e/4+1],lineGap:_.HEAP32[e/4+2]};return _.stackRestore(t),n}vExtents(){let t=_.stackSave(),e=_.stackAlloc(48);A.hb_font_get_v_extents(this.ptr,e);let n={ascender:_.HEAP32[e/4],descender:_.HEAP32[e/4+1],lineGap:_.HEAP32[e/4+2]};return _.stackRestore(t),n}glyphName(t){let e=_.stackSave(),n=256,i=_.stackAlloc(n);A.hb_font_glyph_to_string(this.ptr,t,i,n);let s=De(i);return _.stackRestore(e),s}drawGlyph(t,e,n){let i=Et(n);try{A.hb_font_draw_glyph(this.ptr,t,e.ptr,i)}finally{fe(i)}}drawGlyphOrFail(t,e,n){let i=Et(n);try{return!!A.hb_font_draw_glyph_or_fail(this.ptr,t,e.ptr,i)}finally{fe(i)}}paintGlyph(t,e,n,i=0,s={red:0,green:0,blue:0,alpha:255}){let o=Et(n);try{A.hb_font_paint_glyph(this.ptr,t,e.ptr,o,i,Ui(s))}finally{fe(o)}}paintGlyphOrFail(t,e,n,i=0,s={red:0,green:0,blue:0,alpha:255}){let o=Et(n);try{return!!A.hb_font_paint_glyph_or_fail(this.ptr,t,e.ptr,o,i,Ui(s))}finally{fe(o)}}getGlyphColorPng(t){let e=A.hb_ot_color_glyph_reference_png(this.ptr,t),n=A.hb_blob_get_length(e),i;if(n){let s=A.hb_blob_get_data(e,0);i=_.HEAPU8.slice(s,s+n)}return A.hb_blob_destroy(e),i}glyphToPath(t){let e=[];return this.drawGlyph(t,wc(),e),e.join("")}glyphHAdvance(t){return A.hb_font_get_glyph_h_advance(this.ptr,t)}glyphVAdvance(t){return A.hb_font_get_glyph_v_advance(this.ptr,t)}glyphHOrigin(t){let e=_.stackSave(),n=_.stackAlloc(4),i=_.stackAlloc(4),s;return A.hb_font_get_glyph_h_origin(this.ptr,t,n,i)&&(s=[_.HEAP32[n/4],_.HEAP32[i/4]]),_.stackRestore(e),s}glyphVOrigin(t){let e=_.stackSave(),n=_.stackAlloc(4),i=_.stackAlloc(4),s;return A.hb_font_get_glyph_v_origin(this.ptr,t,n,i)&&(s=[_.HEAP32[n/4],_.HEAP32[i/4]]),_.stackRestore(e),s}glyphExtents(t){let e=_.stackSave(),n=_.stackAlloc(16),i;return A.hb_font_get_glyph_extents(this.ptr,t,n)&&(i={xBearing:_.HEAP32[n/4],yBearing:_.HEAP32[n/4+1],width:_.HEAP32[n/4+2],height:_.HEAP32[n/4+3]}),_.stackRestore(e),i}glyph(t,e=0){let n=_.stackSave(),i=_.stackAlloc(4),s;return A.hb_font_get_glyph(this.ptr,t,e,i)&&(s=_.HEAPU32[i/4]),_.stackRestore(n),s}nominalGlyph(t){let e=_.stackSave(),n=_.stackAlloc(4),i;return A.hb_font_get_nominal_glyph(this.ptr,t,n)&&(i=_.HEAPU32[n/4]),_.stackRestore(e),i}variationGlyph(t,e){let n=_.stackSave(),i=_.stackAlloc(4),s;return A.hb_font_get_variation_glyph(this.ptr,t,e,i)&&(s=_.HEAPU32[i/4]),_.stackRestore(n),s}glyphFromName(t){let e=_.stackSave(),n=_.stackAlloc(4),i=Mc(t),s;return A.hb_font_get_glyph_from_name(this.ptr,i.ptr,i.length,n)&&(s=_.HEAPU32[n/4]),i.free(),_.stackRestore(e),s}glyphToJson(t){let e=[];return this.drawGlyph(t,Cc(),e),e}setScale(t,e){A.hb_font_set_scale(this.ptr,t,e)}setVariations(t){let e=_.stackSave(),n=_.stackAlloc(8*t.length);t.forEach((i,s)=>{i.writeTo(n+s*8)}),A.hb_font_set_variations(this.ptr,n,t.length),_.stackRestore(e)}setFuncs(t){A.hb_font_set_funcs(this.ptr,t.ptr)}getLookupOpticalBound(t,e,n){return A.hb_ot_layout_lookup_get_optical_bound(this.ptr,t,e,n)}getLigatureCarets(t,e){let n=_.stackSave(),i=0,s=128,o=_.stackAlloc(4),a=_.stackAlloc(512),l=[];for(;s==128;){_.HEAPU32[o/4]=s,A.hb_ot_layout_get_ligature_carets(this.ptr,t,e,i,o,a),s=_.HEAPU32[o/4];let c=_.HEAP32.subarray(a/4,a/4+s);l.push(...Array.from(c)),i+=s}return _.stackRestore(n),l}getMetricPosition(t){let e=_.stackSave(),n=_.stackAlloc(4),i;return A.hb_ot_metrics_get_position(this.ptr,t,n)&&(i=_.HEAP32[n/4]),_.stackRestore(e),i}getMetricPositionWithFallback(t){let e=_.stackSave(),n=_.stackAlloc(4);A.hb_ot_metrics_get_position_with_fallback(this.ptr,t,n);let i=_.HEAP32[n/4];return _.stackRestore(e),i}getMetricVariation(t){return A.hb_ot_metrics_get_variation(this.ptr,t)}getMetricXVariation(t){return A.hb_ot_metrics_get_x_variation(this.ptr,t)}getMetricYVariation(t){return A.hb_ot_metrics_get_y_variation(this.ptr,t)}};var Xf={INVALID:0,TEXT:X("TEXT"),JSON:X("JSON")};var qf=class Ie{static{this.GLOBAL_START=0}static{this.GLOBAL_END=4294967295}constructor(t,e=1,n=Ie.GLOBAL_START,i=Ie.GLOBAL_END){this.tag=t,this.value=e,this.start=n,this.end=i}static fromString(t){let e=_.stackSave(),n=_.stackAlloc(16),i=xn(t),s;return A.hb_feature_from_string(i.ptr,-1,n)&&(s=new Ie(Vt(_.HEAPU32[n/4]),_.HEAPU32[n/4+1],_.HEAPU32[n/4+2],_.HEAPU32[n/4+3])),i.free(),_.stackRestore(e),s}toString(){let t=_.stackSave(),e=_.stackAlloc(16);this.writeTo(e);let n=128,i=_.stackAlloc(n);A.hb_feature_to_string(e,i,n);let s=De(i);return _.stackRestore(t),s}writeTo(t){_.HEAPU32[t/4]=X(this.tag),_.HEAPU32[t/4+1]=this.value,_.HEAPU32[t/4+2]=this.start,_.HEAPU32[t/4+3]=this.end}},Vi=class Gi{constructor(t,e=0){this.tag=t,this.value=e}static fromString(t){let e=_.stackSave(),n=_.stackAlloc(8),i=xn(t),s;return A.hb_variation_from_string(i.ptr,-1,n)&&(s=new Gi(Vt(_.HEAPU32[n/4]),_.HEAPF32[n/4+1])),i.free(),_.stackRestore(e),s}toString(){let t=_.stackSave(),e=_.stackAlloc(8);this.writeTo(e);let n=128,i=_.stackAlloc(n);A.hb_variation_to_string(e,i,n);let s=De(i);return _.stackRestore(t),s}writeTo(t){_.HEAPU32[t/4]=X(this.tag),_.HEAPF32[t/4+1]=this.value}};async function Wi(r){vc(await Di({wasmBinary:r}))}var Ue={title:{ink:[{glyph:"缘",wght:529,optical:[0,15,935,943],before:0},{glyph:"起",wght:515,optical:[1021,45,1968,957],before:86},{glyph:"经",wght:520,optical:[2048,19,2992,888],before:80},{glyph:"济",wght:516,optical:[3087,8,4018,941],before:95},{glyph:"学",wght:535,optical:[4109,0,5055,937],before:91}],w:5055,h:957,outline:'<path d="M732.3 117V146.2H465.7V117ZM699.9 117 738.1 76.7 817.4 143.5Q807.6 153.7 781.8 155.5L722.2 367.6H639.7L710.3 117ZM527 425.7Q577.1 466.6 609.1 519.8Q641.1 573 657.8 630.3Q674.6 687.6 677.8 741.7Q681 795.8 673.2 838.6Q665.4 881.3 648.6 905.3Q635.8 924.9 607.8 934Q579.8 943.1 535.2 943.1Q534.2 909.8 515.5 894.4Q506.5 886.9 484.9 880.4Q463.2 873.9 438.1 869.3V853.5Q457.1 854.5 481.5 856Q505.9 857.5 528 858.5Q550.1 859.5 560.5 859.5Q570.1 859.5 576 858Q581.9 856.5 585.5 850.7Q594.9 834.1 599.8 799.3Q604.7 764.5 603.3 719.1Q601.9 673.8 592.7 623.8Q583.5 573.8 564.7 524.7Q545.8 475.6 514.9 435.1ZM705.5 522.6Q720.7 590.5 751.1 648.5Q781.5 706.5 827 748.3Q872.5 790.2 931.9 810.6L930.9 821.6Q907.6 828.6 890.9 848.2Q874.1 867.8 867.3 900.3Q811.7 864.1 776.9 811.9Q742 759.7 721.6 689.2Q701.3 618.6 689.5 527.4ZM595.9 538.9Q561.5 572.3 513.1 606.8Q464.7 641.2 410.3 671.9Q355.9 702.6 302.5 725.1L295.3 711Q342.5 682.2 389.4 641.7Q436.4 601.3 477.4 555.3Q518.4 509.3 544.5 465.1ZM633.5 662.9Q589.8 705.3 529.7 748.9Q469.6 792.6 400.5 830.4Q331.4 868.3 259.8 893.6L254 879.6Q321.2 843.6 386.5 792.9Q451.8 742.2 507.4 684Q562.9 625.8 601.1 569.4ZM881.4 472.4Q872.4 484.4 849.4 475.4Q825.6 490 787.1 510.5Q748.7 531.1 703.7 551.1Q658.7 571.2 615.2 584.9L608.3 575Q640.4 551.2 676.2 517.9Q712 484.7 743.6 452.5Q775.1 420.3 792.7 398.9ZM655.1 363.2Q601.3 434.2 511.1 485.3Q421 536.4 311.3 568.9L303.3 554.2Q381.2 516.4 443.9 462Q506.5 407.6 544.6 347.2H655.1ZM847.8 280.9Q847.8 280.9 856.6 288.4Q865.4 295.9 879 307.9Q892.6 319.9 907.6 334Q922.5 348 934.5 360.4Q930.9 376.4 908.1 376.4H317.9L309.9 347.2H799.5ZM572.5 34.2Q570.5 44.2 559.8 52Q549.1 59.8 526.1 57.6L539.1 39.8Q533.6 60 523.9 88.9Q514.2 117.8 503 149.9Q491.8 182 481.2 211.2Q470.6 240.4 462.1 262.2H467.6L442 288.1L368.5 240.4Q377.4 233.4 390.9 225.7Q404.4 217.9 415.4 215.1L386.9 244.2Q395.9 223.6 406.9 193.6Q417.9 163.6 428.9 130.6Q439.9 97.6 449 67Q458.1 36.4 463.3 15ZM712.6 233.6V262.8H440.6V233.6ZM365.3 254.1Q360.8 262.9 345.8 266.7Q330.9 270.5 307.1 260.5L335.6 253.3Q314.3 288.5 281.6 332.7Q248.9 376.9 209.5 422.6Q170.1 468.2 128.3 510.6Q86.4 553 46.6 584.5L45 573.1H89.1Q85.1 610.8 72.7 632.6Q60.3 654.3 45.3 660.3L4.2 559.7Q4.2 559.7 16.5 556.6Q28.8 553.5 34.4 549.3Q65 520.7 98.5 476.4Q132 432.2 163.9 381Q195.7 329.8 221.4 280.8Q247.1 231.8 261.5 194.4ZM268.8 63.6Q264.8 73 250.8 78.9Q236.8 84.8 211.6 76.4L240.5 68Q219.2 107.1 185.7 155.8Q152.1 204.5 113.9 250.6Q75.7 296.8 40.2 329.2L39.1 317.8H82.3Q78.8 355.1 66.8 376.4Q54.9 397.8 39.7 403.8L0 305.4Q0 305.4 10.4 302.3Q20.8 299.2 26 295.4Q44.4 274.2 64.3 239.7Q84.2 205.2 102.3 165.3Q120.4 125.4 134.8 87.1Q149.1 48.8 156.5 20.6ZM0.2 783.5Q29 773.9 77.9 755.8Q126.9 737.7 186.5 713.7Q246.1 689.7 307 663.7L311.8 676.3Q272.8 708.7 215.2 753.7Q157.6 798.7 78.7 852.2Q77.3 861.6 72.3 869.2Q67.3 876.8 59.5 880.2ZM19.4 562.5Q44.8 559.3 88.7 552.4Q132.5 545.5 186.6 535.6Q240.8 525.7 296.2 514.9L299 528.9Q262.2 547.4 195.8 579.4Q129.4 611.5 52.3 643.9ZM13.2 308Q36 307.6 73.4 305.9Q110.8 304.2 156.9 300.9Q202.9 297.5 249.9 293.7L250.9 308.3Q231.3 316.9 198.8 330.9Q166.3 344.8 126.6 360.2Q86.9 375.6 44.9 390.8Z"/><path d="M1526.7 116.2H1869.3V144.4H1535.7ZM1804.1 116.2H1793.7L1835.6 70.8L1926.5 138.7Q1921.5 145 1910.1 150.8Q1898.7 156.6 1883.5 159.6V435.7Q1883.5 438.6 1871.9 443.7Q1860.3 448.8 1845.1 453.2Q1829.9 457.6 1816.6 457.6H1804.1ZM1581.5 365.3H1853.9V393.5H1581.5ZM1546.8 365.3V330.5V328.5L1636.5 365.3H1623.7V670.5Q1623.7 681.6 1630.7 685.5Q1637.8 689.5 1664.2 689.5H1761Q1792 689.5 1815.7 689.2Q1839.4 688.8 1848.7 687.9Q1858.1 686.9 1862.3 684.7Q1866.6 682.6 1870 675.3Q1876.5 663.3 1885 628.7Q1893.5 594.2 1903.9 551.9H1916.8L1919.2 680Q1937.4 686.2 1943.3 693.6Q1949.3 701.1 1949.3 712.1Q1949.3 729.3 1933.9 740Q1918.5 750.7 1876.7 755.8Q1835 761 1756.2 761H1648.5Q1606.4 761 1584.4 754.3Q1562.5 747.7 1554.6 731.3Q1546.8 715 1546.8 686ZM1150.8 633.4Q1176 706.9 1209.3 750.9Q1242.6 795 1287.8 817.1Q1333.1 839.1 1394.2 846.4Q1455.3 853.7 1534.8 853.7Q1564.5 853.7 1607.6 853.7Q1650.7 853.7 1700.4 853.7Q1750.1 853.7 1800.1 853.3Q1850.1 852.8 1893.9 852.3Q1937.7 851.8 1967.8 850.8V863.8Q1943.8 868.5 1931.6 886.2Q1919.5 903.9 1917.9 927.8Q1886.5 927.8 1835.4 927.8Q1784.2 927.8 1727.4 927.8Q1670.5 927.8 1618.7 927.8Q1566.8 927.8 1532.5 927.8Q1448.5 927.8 1385.1 916.1Q1321.7 904.4 1274.9 874Q1228.1 843.5 1195 786.9Q1161.9 730.3 1137.8 640.3ZM1246 45 1359.9 55.8Q1358.9 65.2 1351 72.1Q1343.2 78.9 1325.5 81.9V395.8H1246ZM1071.7 196.7H1377.4L1424.2 136.2Q1424.2 136.2 1439.4 148.1Q1454.5 160.1 1475.3 177.2Q1496 194.3 1512.1 209.8Q1508.7 225.6 1486 225.6H1079.7ZM1033 378.8H1396.8L1445 315.6Q1445 315.6 1460.2 327.9Q1475.3 340.2 1496.3 357.7Q1517.2 375.2 1533.9 391.3Q1529.9 407.1 1507.1 407.1H1041ZM1295.1 593.3H1393.8L1441 528.7Q1441 528.7 1449.7 536.3Q1458.4 543.9 1472 555.6Q1485.6 567.3 1500.4 580.8Q1515.2 594.3 1527.1 606.4Q1523.5 622.2 1500.7 622.2H1295.1ZM1110 478.7 1224.3 497.3Q1222 508.2 1213 514.5Q1204 520.7 1187.2 522.3Q1183.8 577.8 1174.9 637.3Q1166 696.8 1149 754.7Q1132 812.5 1103.4 864.2Q1074.9 915.9 1031.1 956.5L1020.5 945.4Q1049 900.5 1067.3 844.1Q1085.5 787.8 1095.6 725.5Q1105.7 663.2 1108.8 600.2Q1111.9 537.1 1110 478.7ZM1264.1 413.4 1377.4 425.9Q1375.8 435.7 1367.8 442.8Q1359.8 449.9 1341 452.9V873.4L1264.1 832.8Z"/><path d="M2898.9 782.9Q2898.9 782.9 2908.2 790.3Q2917.5 797.7 2932.2 809.3Q2947 821 2963 834.3Q2979 847.6 2992.3 860.2Q2988.3 876.2 2965.5 876.2H2373.7L2365.7 847H2848ZM2664.8 309.1Q2755.8 316.8 2817.8 335.6Q2879.8 354.3 2917 378.2Q2954.2 402.1 2970.4 426.1Q2986.6 450.1 2985 469.1Q2983.4 488.1 2967.8 497.7Q2952.3 507.3 2926.9 501.9Q2905.4 480.4 2873.3 455.5Q2841.1 430.6 2803.4 405.3Q2765.7 380 2727.7 358.4Q2689.7 336.7 2657 321.1ZM2765.9 101.7 2822.1 50 2911.2 129.6Q2906 137.4 2896.5 139.8Q2887.1 142.2 2868 142.9Q2817.5 217.1 2742.6 287.1Q2667.8 357.1 2574.8 415.2Q2481.8 473.3 2375.4 514.8L2365.7 500.6Q2428.4 464.6 2489.7 418.6Q2551 372.6 2605.8 320Q2660.6 267.4 2704.5 211.9Q2748.5 156.4 2777.1 101.7ZM2824.6 101.7V131H2434.4L2425.3 101.7ZM2719.6 560.7V861.4L2634.8 861.3V560.7ZM2836.9 491.3Q2836.9 491.3 2852.9 503.6Q2868.9 515.9 2890.3 533.9Q2911.8 551.8 2929.6 568.1Q2925.6 584.1 2902.7 584.1H2451.9L2443.9 554.9H2787ZM2471.2 255.7Q2466.2 264.5 2450.6 267.5Q2435.1 270.4 2412.7 259L2442.1 252.6Q2416.5 288.2 2377.1 332.3Q2337.8 376.3 2289.7 422Q2241.6 467.7 2191.7 509.3Q2141.7 550.9 2094.7 582.5L2092.9 571.7H2139.7Q2135.7 612.2 2122.4 635Q2109.1 657.8 2092 664.5L2050 557Q2050 557 2063.1 553.9Q2076.2 550.8 2082.5 545.6Q2118.7 518.1 2159.9 473.7Q2201.1 429.3 2240.4 377.9Q2279.7 326.5 2311.5 276.7Q2343.2 226.8 2361.1 189.5ZM2367.6 74Q2363.6 83.4 2349.1 87.9Q2334.5 92.4 2310.3 83.2L2339.9 76.5Q2320.5 104.5 2291.9 138.4Q2263.3 172.2 2229.2 206.4Q2195.1 240.5 2159.7 271.5Q2124.4 302.5 2091.7 325.2L2090.5 314.2H2137.5Q2133.9 354.7 2121.2 378.2Q2108.5 401.7 2091.4 408.4L2047.8 301.1Q2047.8 301.1 2059.5 298Q2071.2 294.9 2077.1 290.8Q2101.1 270.7 2127.1 236.7Q2153.2 202.8 2177.6 163.5Q2202 124.2 2221.4 86Q2240.9 47.8 2251.5 19ZM2050.9 776.8Q2085.8 771.2 2146.5 759Q2207.1 746.8 2282.3 729.6Q2357.5 712.4 2434.4 693.4L2437.6 706.7Q2384.6 735.9 2306.7 775.8Q2228.8 815.6 2121.9 862.4Q2119.2 871.8 2112.4 878.6Q2105.6 885.4 2097.4 887.8ZM2062.9 563Q2093.8 560.8 2147.7 555.5Q2201.6 550.1 2269 542.4Q2336.4 534.8 2407.5 526.5L2409.3 540.6Q2363.6 558.5 2282.5 588.4Q2201.4 618.4 2102.4 648.4ZM2064.1 306.9Q2090.6 306.9 2136.8 305.8Q2183 304.7 2240.5 302.9Q2298 301.1 2357.6 298.5L2358.2 312.8Q2332.9 322.1 2292.7 335.7Q2252.4 349.4 2202.3 365.2Q2152.3 381 2097.3 396.8Z"/><path d="M3593.6 8Q3644 19.6 3672.6 38Q3701.3 56.4 3712.4 76.4Q3723.6 96.5 3721.5 114.7Q3719.5 132.8 3708 144.2Q3696.5 155.6 3679.6 156.2Q3662.7 156.7 3644.2 142.3Q3642.1 109.3 3624 73.2Q3605.8 37.2 3583.5 14.8ZM3875.3 158.8Q3816.3 312.8 3678.9 404.8Q3541.5 496.7 3334.6 540.7L3328.8 526.6Q3505.3 470.7 3618 379.1Q3730.8 287.5 3771.7 158.8ZM3610 515.8Q3608.3 525.2 3601.2 531.7Q3594 538.2 3576.3 540.5V641.2Q3575.3 682.4 3565.3 725.2Q3555.3 767.9 3529.2 807.9Q3503.2 847.9 3454.7 882.1Q3406.2 916.4 3327.8 941.4L3318.5 928.7Q3393.7 891.3 3431.9 843.7Q3470.2 796.2 3483.4 743.5Q3496.6 690.8 3496.6 639.2V504.2ZM3865.7 516.6Q3864.7 526.6 3856.6 533.7Q3848.4 540.9 3828.7 543.3V915Q3828.7 918.4 3818.9 924.2Q3809.1 930.1 3794 934.5Q3778.9 939 3762.6 939H3747.8V504.7ZM3512.1 162.9Q3541 230.2 3588.7 278.2Q3636.3 326.1 3701.1 357.7Q3765.8 389.3 3845.7 408Q3925.5 426.6 4018.1 435.5L4017.5 446.2Q3992.2 452.1 3975.7 471Q3959.3 489.9 3952.3 518.7Q3832.3 495.4 3742.9 454.7Q3653.4 413.9 3592.7 345.9Q3532 277.9 3496.4 172.1ZM3916.9 92.4Q3916.9 92.4 3926.4 100.1Q3935.8 107.8 3950.5 119.8Q3965.2 131.8 3981 145.4Q3996.9 159.1 4010.2 172Q4006.2 187.9 3983.5 187.9H3377.5L3369.5 158.8H3866ZM3148.9 651.6Q3158.4 651.6 3163 649.1Q3167.5 646.6 3175.3 631Q3181.1 620.6 3185.7 610.6Q3190.2 600.7 3199.4 579.9Q3208.6 559.1 3226.2 518.2Q3243.9 477.2 3274.2 405.9Q3304.5 334.6 3352.3 222.5L3370.4 226.7Q3359.3 261.1 3345.6 305.1Q3331.9 349.1 3317.3 395.4Q3302.7 441.7 3289.7 484.1Q3276.7 526.4 3267.2 557.8Q3257.7 589.2 3254.1 603.9Q3248.3 627 3244.3 649.7Q3240.3 672.4 3240.7 690.7Q3241 708.4 3246.1 726.4Q3251.1 744.4 3257.5 764.5Q3264 784.6 3268.3 809.2Q3272.6 833.9 3271 865.1Q3270 899.3 3252.5 919.3Q3235 939.3 3205.7 939.3Q3191 939.3 3180.3 926.8Q3169.6 914.3 3166.6 889.3Q3174.5 837.2 3175.2 794.4Q3176 751.5 3170.9 723Q3165.8 694.5 3154.4 687.1Q3144.4 679.7 3132.9 676.7Q3121.5 673.6 3105.5 672.6V651.6Q3105.5 651.6 3114 651.6Q3122.5 651.6 3133.2 651.6Q3143.9 651.6 3148.9 651.6ZM3096.2 253.9Q3153.5 259.3 3189 274Q3224.4 288.7 3241.3 308.5Q3258.1 328.2 3260.6 347.1Q3263 366 3253.8 379.8Q3244.6 393.6 3227.7 396.9Q3210.7 400.2 3190 388.2Q3183.1 365.2 3166.1 341.5Q3149.1 317.9 3128.4 297Q3107.6 276 3087.3 262ZM3174.6 30.9Q3235.5 38.3 3273 55Q3310.4 71.7 3328.2 92.9Q3346 114.2 3348.3 134.3Q3350.7 154.4 3341.4 168.7Q3332.2 182.9 3315 186.5Q3297.7 190 3276.6 177.6Q3268.1 152.6 3250.1 126.9Q3232 101.1 3209.5 78.4Q3186.9 55.6 3165.7 39.6Z"/><path d="M4284.1 359.1H4766V388.6H4293.3ZM4112.7 594H4883L4941.2 520.5Q4941.2 520.5 4951.9 528.9Q4962.5 537.4 4979.3 550.6Q4996 563.8 5013.9 578.8Q5031.9 593.7 5047 607.3Q5042.9 622.9 5018.9 622.9H4121.4ZM4534.7 487.2 4660.5 499.4Q4657.4 520.2 4625.7 525V817.9Q4625.7 850.8 4616.2 875.5Q4606.8 900.2 4576.7 915.2Q4546.7 930.3 4483 936.6Q4479.6 915.1 4473 899.1Q4466.5 883.1 4452.4 872.5Q4437 861.3 4411.9 853.3Q4386.7 845.3 4341.2 838.8V824.3Q4341.2 824.3 4355.7 825.3Q4370.1 826.3 4392.6 827.5Q4415.1 828.8 4439.1 830.3Q4463 831.8 4482.3 832.8Q4501.6 833.8 4509.2 833.8Q4524.4 833.8 4529.5 829.2Q4534.7 824.5 4534.7 812.7ZM4229.7 218.8H4963.9V248.2H4229.7ZM4212.1 148.5 4228.5 147.5Q4253 211.3 4252.1 260.5Q4251.2 309.7 4234.5 342.3Q4217.8 374.8 4194.9 390.4Q4172.7 405.8 4147.5 404.5Q4122.3 403.2 4112.9 382.1Q4104.5 361.7 4114.3 344.7Q4124.1 327.7 4142.7 317.5Q4173.7 298 4196.1 251.6Q4218.5 205.1 4212.1 148.5ZM4916 218.8H4904.8L4959.3 164.7L5054.8 255Q5049.3 261.4 5040 263.6Q5030.8 265.7 5014.7 266.7Q4996.8 283.7 4970.2 303.6Q4943.6 323.5 4914.9 341.9Q4886.2 360.3 4861.3 374L4850.8 366.6Q4862.5 346.6 4874.9 319.7Q4887.4 292.8 4898.5 265.7Q4909.6 238.5 4916 218.8ZM4271.9 15.7Q4331 32.9 4365.9 57.1Q4400.8 81.4 4416.3 106.5Q4431.9 131.7 4431.7 153.8Q4431.5 175.9 4420 190Q4408.5 204.2 4390.5 206.3Q4372.5 208.4 4351.7 192.4Q4347.4 163.7 4333.2 132.6Q4319 101.6 4300 72.8Q4280.9 44 4261.4 22.5ZM4501.3 0Q4558.5 21.3 4590.5 48Q4622.6 74.7 4634.8 101.1Q4647 127.6 4644.3 150Q4641.5 172.4 4628.4 185.7Q4615.2 199.1 4596.2 199.3Q4577.1 199.4 4557.2 181.6Q4557 151.7 4546.9 120.1Q4536.8 88.5 4521.8 58.7Q4506.7 28.9 4490.1 6.4ZM4810.1 2.4 4934.3 46.9Q4930.2 55.6 4920.9 60.3Q4911.5 65.1 4894.2 63.7Q4861.1 103.3 4810.6 151.2Q4760 199.1 4708.4 236H4684.6Q4707.3 203.4 4730.6 162.7Q4753.8 122 4774.8 79.6Q4795.7 37.3 4810.1 2.4ZM4736.7 359.1H4724.5L4778.4 308.9L4867.9 393.9Q4862.4 399.8 4852.8 401.7Q4843.3 403.7 4826 405.1Q4797.5 423.6 4756 445.5Q4714.5 467.4 4670.8 487.1Q4627 506.9 4591 521.3L4580.6 512.3Q4605.3 492.5 4635.6 465.1Q4665.8 437.7 4693.1 409Q4720.5 380.3 4736.7 359.1Z"/>'},leaf:{ink:[{glyph:"第",wght:490,optical:[0,18,927,940],before:0},{glyph:"页",wght:504,optical:[967,27,1881,950],before:40}],w:1881,h:950,outline:'<path d="M836.9 76.7Q836.9 76.7 846.1 83.9Q855.3 91.1 869.4 102.3Q883.5 113.6 899.1 126.6Q914.7 139.7 927.1 152.1Q923.1 168.1 901 168.1H546V138.8H787.5ZM406.6 83.4Q406.6 83.4 420.5 94.6Q434.4 105.9 453.2 122.3Q472 138.7 487.4 153.8Q483.4 169.8 461.7 169.8H154.7V140.5H362.3ZM639.8 152.1Q687.4 163 714.8 179.8Q742.3 196.7 752.9 215.4Q763.6 234.1 761.8 251.1Q760 268.2 749.7 278.5Q739.4 288.9 723.7 289.5Q708 290.1 690.9 276.7Q689 245.7 670.5 212.7Q652 179.7 629.8 159.1ZM665.1 57.1Q662.1 65.1 652.9 70.9Q643.7 76.8 627.4 75.8Q593.8 145.9 548.8 204.6Q503.7 263.3 453.4 301.6L439.5 291.6Q472.4 242.5 502.8 169.4Q533.2 96.4 552.1 19ZM233.6 153.1Q280.6 168 307.4 187.7Q334.1 207.4 344.3 227.3Q354.4 247.2 352 264.5Q349.5 281.7 338.7 291.9Q327.8 302.1 312.5 302Q297.1 301.9 281 287.8Q280.1 254.7 262.1 218.7Q244.2 182.7 223 159.7ZM274.1 56.3Q270.1 64.3 260.8 69.7Q251.5 75 235.1 74Q192.9 161.2 134.7 231Q76.6 300.8 12.6 346.1L0 335.5Q31.3 298.4 61.9 248.1Q92.4 197.9 118.9 138.8Q145.3 79.7 163.5 18ZM238.4 471.1H209.5L219.3 465.4Q215.3 488.4 208.1 522.4Q200.9 556.4 192.5 590.6Q184 624.7 177.3 649H186.3L151.8 686L72 628.9Q83 621.1 99.8 613.7Q116.7 606.3 130.1 604L104.2 639Q109.6 621 115.6 594.1Q121.6 567.2 127.9 536.9Q134.2 506.7 139.6 478Q144.9 449.3 147.6 428ZM493.5 637Q417.6 735.7 292.6 809Q167.6 882.4 13.7 927L5 910.4Q88.7 876.7 163 831.2Q237.2 785.6 297.7 731.7Q358.2 677.8 399.3 621H493.5ZM505.2 916.9Q504.8 921 487.1 930.6Q469.3 940.1 438.9 940.1H425.3V322.1H505.2ZM816.4 621V650.3H146L153.3 621ZM764.4 471.1V500.4H179.9L187.2 471.1ZM766.3 621 808.8 579 890.5 645.9Q885.8 651.6 876.1 655.1Q866.5 658.6 851.5 660.6Q844.1 744 826.3 795.7Q808.5 847.5 778.7 867.9Q760.6 879.6 735.3 886.4Q710.1 893.2 679.5 893.2Q679.8 876.7 676.5 862.5Q673.1 848.3 662.4 840.2Q652.4 832.1 630.4 825.1Q608.4 818 582 813.6L582.7 798.4Q600.7 799.4 624.5 801Q648.3 802.7 669.3 804Q690.3 805.3 699.3 805.3Q711.6 805.3 718.6 804Q725.5 802.7 731.5 798Q745.1 786.8 757.6 740.4Q770 694.1 776.3 621ZM769.9 322.1V351.4H97L88 322.1ZM717.1 322.1 756.5 280 841.9 344.2Q837.9 349.2 827.8 354.6Q817.6 359.9 804.3 362.2V532.3Q804.3 535.6 793.3 541.2Q782.3 546.7 767.4 551.4Q752.6 556.1 739 556.1H726.5V322.1Z"/><path d="M1504.1 386.5Q1502.7 396.6 1495 403.6Q1487.3 410.6 1470.3 412.6Q1468.3 481 1464.6 541.1Q1461 601.2 1447.9 652.7Q1434.9 704.3 1405.2 748.7Q1375.6 793.1 1321.8 829.8Q1268.1 866.4 1183.6 896.2Q1099.2 926 975.6 949.9L967.1 933.1Q1096.9 899.9 1177 859.7Q1257.2 819.6 1300.3 770.3Q1343.3 721 1361 661.7Q1378.7 602.4 1381.2 531.2Q1383.6 460 1384.3 375.3ZM1451.4 710.8Q1562.7 727.4 1638.8 752.4Q1714.9 777.3 1761.3 805.5Q1807.7 833.6 1829.5 860.4Q1851.3 887.1 1851.9 907.8Q1852.5 928.5 1837 938.8Q1821.4 949.2 1795 944.4Q1767.1 918.2 1724.7 888Q1682.3 857.8 1633.1 827.3Q1583.8 796.8 1534.9 769.8Q1485.9 742.7 1443.5 724ZM1203 711.9Q1203 715.7 1192.9 722.9Q1182.8 730.2 1166.9 735.4Q1151 740.6 1133 740.6H1119.9V275.8V237L1209.5 275.8H1675.6V305.1H1203ZM1639.4 275.8 1680.6 230.9 1768.1 298.5Q1764.1 303.5 1754.5 308.2Q1744.9 312.9 1731.6 315.2V696Q1731.6 699.4 1719.8 705.4Q1708 711.3 1692 716.1Q1676 720.9 1661.7 720.9H1648.4V275.8ZM1467.5 94.3Q1452.4 127 1432.7 164.7Q1413 202.3 1392.7 236.1Q1372.5 269.8 1354 294.1H1332.3Q1337.1 270.1 1341.6 234.7Q1346 199.2 1350.1 161.4Q1354.2 123.7 1356.8 94.3ZM1781.8 27Q1781.8 27 1791.8 34.8Q1801.9 42.7 1817.2 54.6Q1832.6 66.5 1849.6 80.4Q1866.6 94.4 1880.9 107.6Q1876.9 123.6 1853.4 123.6H989.7L981.1 94.3H1728.2Z"/>'}};var Pc,Ic=r=>document.getElementById(r).textContent.trim(),Lc=r=>{let t=atob(Ic(r)),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function Xi(r){let t=document.getElementById(r).dataset.src;if(!t)return Lc(r);let e=await fetch(t,{credentials:"omit",mode:"same-origin"});if(!e.ok)throw Error("Cannot load type resource "+r);return new Uint8Array(await e.arrayBuffer())}var Dc=async()=>{let[r,t]=await Promise.all([Xi("fulltype"),Xi("shaper")]),e=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")),[n]=await Promise.all([new Response(e).arrayBuffer(),Wi(t)]),i=new yn(new Bi(n)),s=new zi(i);return s.setScale(1e3,1e3),s},Fe="缘起经济学",Uc=Ue.title.ink.map((r,t)=>({wght:r.wght,gap:r.before,top:r.optical[1],x:[1e3,1e3,1003,1e3,1018][t],y:[1e3,986,1e3,998,1010][t]})),Ne={wght:[200,900],gap:[-70,340],top:[-220,820],x:[860,1140],y:[860,1140]},vn=Object.keys(Ne),qi={wght:"字重",gap:"左侧墨距",top:"上缘位置",x:"字宽",y:"字高"},Qi=r=>r===Fe?Uc.map(t=>({...t})):Array.from(r,(t,e)=>({wght:510,gap:e?92:0,top:0,x:1e3,y:1e3})),Yi=r=>typeof r=="string"&&/^\p{Script=Han}{1,10}$/u.test(r),bt=r=>+Number(r).toFixed(2),Fc="http://www.w3.org/2000/svg",Zi="YQ-type-1",bn="Noto Serif SC 2.003";function $i(){let r=R("#type-studio"),t=R("#status-type"),e=R("#measure-ink"),n=R("#set-type"),i=R("#personal-title"),s=R("#hero-type"),o=null,a=null,l=null,c=!1,h=1,u=!0,p=!0,d=!1,m=!1,g={ink:"#143136",text:Fe,edits:Qi(Fe)},b=[],v=new Map,T=y=>{t.textContent=y},w=(y,E)=>{let B=y+E;if(v.has(B))return v.get(B);let H=o.nominalGlyph(y.codePointAt(0));if(!H)throw Error("内置字体缺少「"+y+"」。可改用同义字再试。");o.setVariations([new Vi("wght",E)]);let z=o.glyphToPath(H).replace(/-?(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?/g,rt=>String(bt(rt)));if(!z)throw Error("「"+y+"」没有可用的字形轮廓。");e.setAttribute("d",z);let{x:Y,y:V,width:q,height:K}=e.getBBox();if(!q||!K)throw Error("无法读取这个字的实际边缘。");let Z={d:z,l:Y,r:Y+q,b:V,t:V+K,width:q,height:K};return v.size>180&&v.delete(v.keys().next().value),v.set(B,Z),Z},I=y=>{let E=Qi(y);return y!==Fe&&Array.from(y).forEach((B,H)=>{E[H].top=Math.max(-220,Math.min(820,Math.round(850-w(B,E[H].wght).t)))}),E};function M(y,E=!1){let B=0,H=Array.from(y.text,(ot,Qt)=>{let kt=y.edits[Qt],At=w(ot,E?520:kt.wght),oe=E?1:kt.x/1e3,ae=E?1:kt.y/1e3,ce=E?Qt*1e3+At.l:B+kt.gap,Ee=E?850-At.t:kt.top,Te=At.width*oe,we=At.height*ae;B=ce+Te;let Ce=`<path transform="translate(${bt(ce-At.l*oe)} ${bt(Ee+At.t*ae)}) scale(${oe} -${ae})" d="${At.d}"/>`;return{x:ce,y:Ee,w:Te,h:we,path:Ce}}),z=Math.min(...H.map(ot=>ot.y)),Y=Math.max(...H.map(ot=>ot.y+ot.h)),V=Math.min(...H.map(ot=>ot.x)),q=bt(Math.max(...H.map(ot=>ot.x+ot.w))-V),K=bt(Y-z),Z=16,rt=[bt(V-Z),bt(z-Z),q+2*Z,K+2*Z].join(" "),yt=H.map(ot=>ot.path).join(""),hn=`<svg xmlns="${Fc}" width="${Math.round(q+Z*2)}" height="${Math.round(K+Z*2)}" viewBox="${rt}" fill="${y.ink}"><title>${y.text}</title><desc>${bn} · 字样台</desc>${yt}</svg>`;return{forms:H,width:q,height:K,top:z,bottom:Y,l:V,inside:yt,svg:hn}}function P(){let y=M(g,!u);a=u?y:M(g);let B=u?g.edits[h]:null,H=g.ink==="#fffaed"?"#fbba8a":"#b4371e",z=y.forms[h],Y=y.forms.map(({x:q,y:K,w:Z,h:rt},yt)=>`<rect x="${q}" y="${K}" width="${Z}" height="${rt}" fill="none" stroke="${yt===h?H:"currentColor"}" stroke-opacity="${yt===h?1:.25}" stroke-width="${yt===h?3:2}" />`).join(""),V=`<g fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2"><path d="M${y.l-30} ${y.top}h${y.width+60} M${y.l-30} ${y.bottom}h${y.width+60}" stroke-dasharray="10 11"/></g>${Y}<path d="M${z.x} ${y.bottom+48}h${z.w}" stroke="${H}" stroke-width="10"/>`;s.setAttribute("viewBox",[bt(y.l-38),bt(y.top-70),y.width+76,y.height+148].join(" ")),s.setAttribute("aria-label",(u?"调整中":"统一字框")+"的字样 "+g.text),s.style.color=g.ink,s.classList.toggle("turn-around",m),s.classList.toggle("small-type",d),R("#invert").textContent=m?"转正":"倒看",R("#thumbnail").textContent=d?"放大看":"缩小看",R("#invert").setAttribute("aria-pressed",String(m)),R("#thumbnail").setAttribute("aria-pressed",String(d)),R("#measure").disabled=d,s.innerHTML=y.inside+(p&&!d?V:"")+y.forms.map(({x:q,y:K,w:Z,h:rt},yt)=>`<rect x="${q}" y="${K}" width="${Z}" height="${rt}" fill="transparent" data-ink-pick="${yt}" style="cursor:pointer"/>`).join(""),R(".photo-type").classList.toggle("reverse",g.ink==="#fffaed"),R("#type-details").textContent=`墨面　${Math.round(y.width)} × ${Math.round(y.height)}　 ·　${(y.width/y.height).toFixed(2)} ∶ 1`,R("#glyph-active").textContent=u?"调「"+Array.from(g.text)[h]+"」":"统一字重 520 · 原始字框",R("#type-strips").disabled=!u,R("#tb-undo").disabled=!b.length,R("#tb-switch").setAttribute("aria-pressed",String(!u)),R("#tb-switch").textContent=u?"看原始字框":"回到调样",R("#measure").setAttribute("aria-pressed",String(p&&!d)),R("#measure").textContent=p&&!d?"隐去标线":"看墨迹边界",st("[data-letter]").forEach((q,K)=>q.setAttribute("aria-pressed",String(K===h))),st("[data-ink]").forEach(q=>q.setAttribute("aria-pressed",String(g.ink===q.dataset.ink)));for(let q of vn){let K=R("#cut-"+q);K.disabled=q==="gap"&&h===0;let Z=B?B[q]:q==="wght"?520:q==="x"||q==="y"?1e3:0;K.value=Z,K.style.setProperty("--value",100*(Z-+K.min)/(+K.max-+K.min)+"%");let rt=!u&&["gap","top"].includes(q)||K.disabled?"—":q==="x"||q==="y"?bt(Z/10)+"%":String(Z);R("#cut-value-"+q).textContent=rt,K.setAttribute("aria-valuetext",rt)}st('[data-send="svg"],[data-send="png"]').forEach(q=>q.disabled=!u)}function x(y){h=y,T(""),P()}function D(){i.value=g.text,R("#type-tabs").innerHTML=Array.from(g.text,(y,E)=>`<button type="button" data-letter="${E}" aria-label="第 ${E+1} 字，${y}">${y}</button>`).join(""),st("[data-letter]").forEach((y,E)=>y.onclick=()=>x(E)),P()}function F(){let y=JSON.stringify({style:g,current:h});y!==l&&(l=y,b.push(y),b.length>60&&b.shift())}let S=null;for(let y of vn){let E=document.createElement("label");E.innerHTML=`<span>${qi[y]}<output for="cut-${y}" id="cut-value-${y}"></output></span><input type="range" step="1" id="cut-${y}" min="${Ne[y][0]}" max="${Ne[y][1]}" aria-label="${qi[y]}">`,R("#type-strips").append(E);let B=E.querySelector("input");B.oninput=()=>{S!==B&&(F(),S=B),g.edits[h][y]=+B.value,P()},B.onchange=B.onblur=()=>S=null}let C=new Set(["#143136","#b4381f","#fffaed"]);function k(y,E=0){if(o){try{M(y)}catch(B){T(B.message);return}F(),h=E,u=!0,g=y,D(),T("")}}let N=async()=>{if(r.open||r.showModal(),document.documentElement.classList.add("in-studio"),o){i.focus(),i.select();return}if(!c){c=!0,T("正在本地打开宋体字库…");try{o=await(Pc??=Dc()),h=1,D(),R("#face-ready").hidden=!1,R("#studio-actions").hidden=!1,T(""),r.open&&(i.focus({preventScroll:!0}),i.select()),document.documentElement.dataset.letterpress="ready"}catch(y){console.error("type studio:",y),T("这个浏览器未能打开离线字库。请试用近期版本的桌面浏览器。")}finally{c=!1}}};st("[data-compose]").forEach(y=>y.onclick=N),r.onclose=()=>document.documentElement.classList.remove("in-studio"),R("#exit-type").onclick=()=>r.close(),n.onsubmit=y=>{y.preventDefault();let E=i.value.trim();if(!Yi(E)){T("字样台只排中文短题，请写 1 至 10 个汉字。");return}if(E===g.text){T("标题没变。点一个字，微调它的墨面。");return}try{k({text:E,ink:g.ink,edits:I(E)},Array.from(E).length>1?1:0)}catch(B){T(B.message)}},s.onclick=y=>{let E=y.target.dataset.inkPick;E!==void 0&&x(+E)},R("#tb-switch").onclick=()=>{u=!u,P(),T(u?"":"原始字框供对照。回到调样后可导出作品。")},R("#measure").onclick=()=>{p=!p,P()},R("#thumbnail").onclick=()=>{d=!d,P(),T(d?"缩到拇指宽看节奏。导出仍用完整尺寸。":"")},R("#invert").onclick=()=>{m=!m,P(),T(m?"倒过来看哪道白缝先跳出来。导出仍是正向。":"")},R("#tb-reset").onclick=()=>k({text:g.text,ink:"#143136",edits:I(g.text)},h),R("#tb-undo").onclick=()=>{let y=b.pop();if(!y)return;let E=JSON.parse(y);g=E.style,h=E.current,l=null,u=!0,D(),T("已撤回上一次改动。")},st("[data-ink]").forEach(y=>y.onclick=()=>{F(),g.ink=y.dataset.ink,P()}),st("[data-send]").forEach(y=>y.onclick=async()=>{if(!a)return;let E=y.dataset.send,B="字样 · "+g.text+"."+E;try{if(E==="svg")Ht(a.svg,B,"image/svg+xml;charset=utf-8");else if(E==="json")Ht(JSON.stringify({v:Zi,face:bn,...g},null,2),B,"application/json");else{let H=a,z=new Image,Y=URL.createObjectURL(new Blob([H.svg],{type:"image/svg+xml"}));try{z.src=Y,await z.decode();let V=document.createElement("canvas"),q=Math.min(5600/z.naturalWidth,2060/z.naturalHeight);V.width=Math.round(q*z.naturalWidth),V.height=Math.round(q*z.naturalHeight),V.getContext("2d").drawImage(z,0,0,V.width,V.height),Ht(await Pe(V),B,"image/png")}finally{URL.revokeObjectURL(Y)}}T(E==="json"?"已生成调样记录。用「读入」可以恢复。":"已生成透明底 "+E.toUpperCase()+"，保留字形，去掉标线。")}catch{T("没有生成文件，请再试一次。")}});let O=R("#type-data");R("#read-type").onclick=()=>O.click(),O.onchange=async()=>{let y=O.files[0];if(O.value="",!!y)try{if(y.size>8192)throw Error();let E=JSON.parse(await y.text());if(!E||E.v!==Zi||E.face!==bn||!Yi(E.text)||!C.has(E.ink)||!Array.isArray(E.edits)||E.edits.length!==Array.from(E.text).length)throw Error();let B=E.edits.map((H,z)=>Object.fromEntries(vn.map(Y=>{let V=H[Y],[q,K]=Ne[Y];if(!Number.isInteger(V)||V<q||V>K||!z&&Y==="gap"&&V!==0)throw Error();return[Y,V]})));k({text:E.text,ink:E.ink,edits:B})}catch{T("无法读入。请使用本字样台保存的 JSON 调样记录。")}},location.hash==="#type"&&N()}var ji=Math.sqrt(3),ts=Math.sqrt(5),Nc=.5*(ji-1),de=(3-ji)/6,nd=1/3,id=1/6,sd=(ts-1)/4,rd=(5-ts)/20,Ki=r=>Math.floor(r)|0,Ji=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function es(r=Math.random){let t=Oc(r),e=new Float64Array(t).map(i=>Ji[i%12*2]),n=new Float64Array(t).map(i=>Ji[i%12*2+1]);return function(s,o){let a=0,l=0,c=0,h=(s+o)*Nc,u=Ki(s+h),p=Ki(o+h),d=(u+p)*de,m=u-d,g=p-d,b=s-m,v=o-g,T,w;b>v?(T=1,w=0):(T=0,w=1);let I=b-T+de,M=v-w+de,P=b-1+2*de,x=v-1+2*de,D=u&255,F=p&255,S=.5-b*b-v*v;if(S>=0){let N=D+t[F],O=e[N],y=n[N];S*=S,a=S*S*(O*b+y*v)}let C=.5-I*I-M*M;if(C>=0){let N=D+T+t[F+w],O=e[N],y=n[N];C*=C,l=C*C*(O*I+y*M)}let k=.5-P*P-x*x;if(k>=0){let N=D+1+t[F+1],O=e[N],y=n[N];k*=k,c=k*k*(O*P+y*x)}return 70*(a+l+c)}}function Oc(r){let e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){let i=n+~~(r()*(256-n)),s=e[n];e[n]=e[i],e[i]=s}for(let n=256;n<512;n++)e[n]=e[n-256];return e}var{PI:Bc,cos:cd,sin:ld,abs:hd,sqrt:ud,hypot:fd,min:dd,max:pd,exp:md}=Math,_d=Bc*2;function Mn(r=17){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}var gd=es(Mn(47));var{PI:pe,sin:j,cos:Mt,abs:kc,pow:zc,max:vd,min:bd}=Math,Gt=2*pe;function ns(r,t,e,n,i,s,o,a,l=0){r.save(),r.translate(t,e),r.scale(n/1400,i/542);let c=Mn(s*311+o*389),h="#bb3a21",u="#11383a",p=(s-1)/122,d=(o-1)/122,m={wait:.14,no:-.17,yes:.37,trade:-.33}[a]||0,g=p*1.4-d*.3,b=d*1.2+.8,v=(x,D,F=0)=>{let S=x*Gt,C=pe*2*D+g,k=j(C+2*x*pe+.5*g),N=Math.pow(Math.abs(j(x*Math.PI)),.65),O=78+1244*x+14*N*j(2*S+g),y=258+87*j(S+g)*N-95*j(1.6*S+.8)*N+m*56*N,E=(18+86*N)*(1+.54*j(S*2+g)),B=S*(1.36+.22*d)+.44+p*.9,H=E*1.15*Mt(C+.8*j(2*S)),z=E*(.68+.25*Mt(S*3))*j(C+j(S));return[O+H*Mt(B)-z*j(B)+N*F*H,y+.94*(H*j(B)+z*Mt(B))+N*F*z,k]},T=(x,D,F=1,S=1,C=!1)=>{r.beginPath();for(let[k,N]of x)r.lineTo(k,N);C&&r.closePath(),r.globalAlpha=S,r.lineWidth=F,r.strokeStyle=D,r.stroke()},w=(x,D,F,S,C=1)=>{r.beginPath(),r.arc(x,D,F,0,Gt),r.fillStyle=S,r.globalAlpha=C,r.fill()};r.lineJoin="round",r.lineCap="round";let I=x=>78+1244*(x-1)/122;T([[28,258],[1372,258]],u,1,.22);for(let x=1;x<=123;x++){let D=I(x),F=x===s||x===o?15:x%10===0?8:3;T([[D,258-F],[D,258+F]],u,1.1,.37)}for(let x of[0,1]){let[D,F]=v(.27+x*.49,.63),S=Hc(43+kc(s-o)*.27,43,86);r.beginPath(),r.arc(D,F,S,0,Gt),r.globalAlpha=.22,r.lineWidth=1.2,r.setLineDash([7,5]),r.strokeStyle=u,r.stroke(),r.setLineDash([])}let M=x=>71+1258*x;function P(x,D=!1){let F=[];for(let S=0;S<=290;S++){let C=S/290,k=C*Gt,N=2*pe*x,O=0,y=0;if(l===1)[O,y]=v(C,x,0),y=264+(y-263)*.82;else{let E=C*2-1,B=.87+.12*j(2.6*k+d*8),H=Math.pow(Math.max(0,j(pe*C)),.44),z=k*(1+.13*p)+m,Y=N+.54*j(k*1.8-.4)+g,V=j(z+1.11*Y)*21+40*Mt(z*.5+1.3*Y);O=M(C)+(95*j(2*z+g-.5*Y)+72*Mt(1.5*z+Y))*H,y=256+H*(123*j(z+.06+(x-.5)*b)+98*Mt(z*1.91-Y+g)+V)*B,l===2&&(O=M(C)+H*109*Mt(N+z*1.2),y=260+H*(123*j(z+j(N-.05)*.64)+89*Mt(z*2.17+g+N)+V*.65)),l===3&&(O=M(C)+H*(89*j(N+2*k)+70*Mt(N-k)),y=263+H*(127*j(z+.72*j(N))+85*j(N+z*2+g))+(x-.5)*54)}F.push([O,Math.max(52,Math.min(469,260+(y-260)*.872))])}return F}for(let x=0;x<20;x++){let D=c(),F=P(D),S=.82+c()*.34;T(F.map(([C,k])=>[C,(k-260)*S+271]),u,.78,.144)}for(let x=0;x<123;x++){let D=x/122,F=P(D),S=Math.abs(D-p)<.03||Math.abs(D-d)<.024,C=S?2:1.07+1.08*zc(j(D*Gt+.4),4);T(F,S?h:u,C,S?.7:.52-.13*j(D*Gt+2.75))}for(let x of[s,o])T(P((x-1)/122),h,2.3,.97);for(let x=0;x<460;x++){let D=c()*1344+32,F=c()-.5,S=(D-20)/1380,C=262+110*j(S*Gt)+F*283;w(D,C,c()*1.75,x%13===0?h:u,c()*.41)}for(let[x,D]of[[s,!1],[o,!0]]){let F=I(x),S=D?33:495;r.setLineDash([5,5]),T([[F,S],[F,258]],h,1.15,.75),r.setLineDash([]);let C=F>1200?-1:1;r.fillStyle="#f6f2e6",r.globalAlpha=.94,r.fillRect(C===1?F+11:F-119,S-16,110,32),w(F,258,13,"#fcf8e9"),w(F,258,9,h),w(F,S,6.4,h),r.fillStyle=h,r.globalAlpha=1,r.font="27px Plex,monospace",r.textBaseline="middle",r.textAlign=C===1?"left":"right",r.fillText("P. "+String(x).padStart(2,"0"),F+C*18,S)}r.restore()}var Hc=(r,t,e)=>Math.min(e,Math.max(t,r));var is="art/80fc4705be29228a0c.webp";var ss="art/10f107327ef02f116b.webp";var Sn=(r,t=document)=>t.querySelector(r);var An=r=>String(r).padStart(2,"0"),rs=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;var Wc={O:"订单号",Q:"商品数量",B:"批次码",C:"渠道码",D:"站点码"},os=["OOQCBQODCQOBCQBDOCQOBCOQ","OQXXXXXXXQXXXXXQXXXOXXQX","OOQCBQODCQOBCQBDOCQOBCOQ"],Xc=["库位","地区","路线","分拨","供应商","仓区","托盘","站台","包装","货架","货箱","承运","车队","班次","服务点","分组","门店","码头"],Zt={learn:!1,guard:!1,policy:0,build:8};function En(r){let t=0;return[...os[r]].map((e,n)=>{let i=n+1,s=e==="X",o=s?"k"+i:e,a=r===2&&i>=13&&"CB".includes(e),l=e==="Q"||a,c="OQ".includes(e),h=s?Xc[t++]+"码":Wc[e],u=n===0?"00127":n===1&&e==="O"?"00038":e==="Q"?"007":String((n*73+217)%639+1).padStart(5,"0");return{id:i,field:o,title:h,raw:u,expected:l?Number(u):u,version:a?2:1,known:c,notice:r===2&&i===13}})}function Tn(r,t,e=En(r)){let n=new Map,i=new Map,s=new Map,o=new Set,a=0,l=0,c=0,h=0,u=0,p=0;return e.map(d=>{let{field:m,id:g,expected:b,raw:v,known:T,version:w,notice:I}=d;if(I)for(let z of["B","C"])n.has(z)&&(i.set(z,n.get(z)),n.delete(z),p++);let M=n.get(m),P=i.has(m),x=!!M&&M.version===w,D=!x&&(P||!T&&t.guard),F=t.policy===1||t.policy===2&&m==="O",S=x?M.useText?v:Number(v):D?null:F?v:Number(v),C=!D&&S!==b,k=m+":"+w,N=!t.defer||T||o.has(k);o.add(k);let O=t.learn&&N&&(C||D),y=M?.id||i.get(m)?.id||0,E=1+(C?9:0)+(D?3:0)+(O?t.build:0)+(x?1:0);C&&l++,D&&c++,x&&h++,O&&(u++,n.set(m,{id:g,version:w,useText:typeof b=="string"}),i.delete(m)),a+=E;let H={...d,first:S,miss:C,valid:x,useHuman:D,learn:O,kind:C?"miss":P?"renew":D?"review":x?"reuse":"pass",blocked:P,origin:y,from:s.get(m)||0,time:E,minutes:a,escaped:l,manual:c,reused:h,learned:u,retired:p,held:n.size,assets:[...n.keys()]};return(x||O)&&s.set(m,g),H})}var Td=os.map((r,t)=>Tn(t,Zt));var as={miss:"客户退回",pass:"直接通过",reuse:"用例复用",review:"先交人审",renew:"版本复核"};var cs=r=>{let t=new Image;return t.src=r,t},Wt=Math.PI,Dt=Wt/12,me=(r,t)=>Math.sin(r*Dt)*t,_e=(r,t)=>-Math.cos(r*Dt)*t;function qc(r,t){let e=document.createElement("canvas");e.width=e.height=r;let n=e.getContext("2d");n.drawImage(t,0,0,r,r);let i=r/2.18;n.translate(r/2,r/2),n.scale(i,i);function s(a,l,c=.001){n.beginPath(),n.arc(0,0,a,0,Wt*2),n.lineWidth=c,n.strokeStyle=l,n.stroke()}let o=n.createRadialGradient(0,-.1,0,.035,0,.4);o.addColorStop(0,"#163235bb"),o.addColorStop(1,"#081d22ed"),n.fillStyle=o,n.beginPath(),n.arc(0,0,.375,0,Wt*2),n.fill(),n.strokeStyle="#c7ae6a45",n.lineWidth=84e-5;for(let a=0;a<43;a++){n.beginPath();for(let l=0;l<=420;l++){let c=l/420*2*Wt,h=.33+.013*Math.cos(32*c+a*.24)+87e-5*a;n.lineTo(h*Math.cos(c),h*Math.sin(c))}n.stroke()}for(let a of[.313,.368,.372,.862])s(a,"#d6bc7a41");for(let a=0;a<24;a++)n.save(),n.translate(me(a,.872),_e(a,.872)),n.rotate(Dt*(a<=6||a>=18?a:a-12)),n.scale(.001,.001),n.fillStyle=a%3?"#edd9aa":"#fff0c4",n.textAlign="center",n.textBaseline="middle",n.font="500 49px Garamond, Times New Roman,serif",n.fillText(An(a+1),0,2),n.restore();return e}function Qc(r,t){return r.miss?0:t?2:r.valid?1:r.useHuman?3:2}function Yc(r,t,e){return(r===0?.672:.468)+(e?t.miss?.111:.01:Yt((t.time-1)/17,0,1)*.116)}var Zc=(r,t,e,n)=>{let i=n>=0,s=i?r.steps[n]:r,o=i?t.steps[n]:t,a=c=>i?e?c.miss?"退回":"通过":c.time:e?c.escaped:c.minutes;return`<span class="lens-caption">${i?`${An(n+1)} · ${s.title}`:e?"退回单数":"总工时"}</span><div class="lens-totals ${i&&e?"words":""}"><b>${a(s)}</b><i></i><b>${a(o)}</b></div>
 <div class="lens-key"><span>外圈</span><span>内圈</span></div>
 <i class="lens-unit">${e?i?"客户验收":"单":"分钟"}</i>`};function ls(r,t){let e=rs(),n=!1,i=0,s=!1,o,a,l,c=-1,h=r.getContext("2d"),u=cs(ss),p=cs(is),d=Sn(".tally-lens"),m=Sn(".tally-equivalent"),g=[],b=[],v=0;function T(){let{a:S,b:C,blind:k}=a;d.innerHTML=Zc(S,C,k,c);let N=c>=0,O=E=>N?k?E.miss?"退回":"通过":as[E.kind]+"，"+E.time+" 分钟":k?E.escaped+" 单退回":E.minutes+" 分钟",y=(N?"第 "+(c+1)+" 单，"+S.steps[c].title+"。":"")+"外圈"+S.label+"，"+O(N?S.steps[c]:S)+"。内圈"+C.label+"，"+O(N?C.steps[c]:C)+"。";m.textContent=y,r.setAttribute("aria-label",y+" 左右键选择订单，回车查账。")}function w(S){S!==c&&(c=S,a&&T(),s&&a&&!i&&I(l))}function I(S){if(n||!s||!a)return;let C=r.width/2.18;h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,r.width,r.width),h.drawImage(o,0,0),h.translate(r.width/2,r.width/2),h.scale(C,C),c!==-1&&(h.beginPath(),h.arc(0,0,.925,Dt*(c-.5),Dt*(c+.5)),h.arc(0,0,.414,Dt*(c+.5),Dt*(c-.5),!0),h.closePath(),h.fillStyle="#ffd77b48",h.fill(),h.beginPath(),h.arc(me(c,.935),_e(c,.935),.012,0,2*Wt),h.fillStyle="#ffedab",h.fill(),h.lineWidth=.0038,h.strokeStyle="#fed789",h.beginPath(),h.moveTo(me(c,.406),_e(c,.406)),h.lineTo(me(c,.832),_e(c,.832)),h.stroke());for(let N=0;N<48;N++){let O=N%24,y=N<24?0:1,E=g[N],B=b[N]||E,H=S>=l?1:Yt((S-v-O*13-y*50)/560,0,1),z=H===1?1:1-Math.exp(-6*H)*Math.cos(7.9*H),Y=B.r+(E.r-B.r)*z,V=(O===c?.139:.11)*(y?.947:1),q=me(O,Y),K=_e(O,Y);h.save(),h.translate(q,K);let Z=h.createRadialGradient(.012,.018,0,.012,.018,V*.64);Z.addColorStop(0,"#020303fa"),Z.addColorStop(.44,"#050505b8"),Z.addColorStop(1,"#01010100"),h.fillStyle=Z,h.fillRect(-V*.7,-V*.7,V*1.55,V*1.55),E.color===0&&(h.beginPath(),h.arc(0,0,.05,0,Wt*2),h.strokeStyle="#ffab6c",h.lineWidth=.0015,h.stroke()),B.color!==E.color&&H<.5&&(h.drawImage(p,B.color*144,y*144,144,144,-V/2,-V/2,V,V),h.globalAlpha=H*2),h.drawImage(p,E.color*144,y*144,144,144,-V/2,-V/2,V,V),h.restore()}h.beginPath(),h.arc(0,0,.914,0,2*Wt);let k=h.createLinearGradient(-.76,-.63,.82,.41);[[0,"#fffac315"],[.18,"#fff9d512"],[.28,"#ffe8b30c"],[.4,"#ffefb400"],[.7,"#ffe8b500"],[.94,"#f9e5bc0e"],[1,"#fff6d600"]].forEach(([N,O])=>k.addColorStop(N,O)),h.fillStyle=k,h.fill()}function M(S){i=0,!n&&(I(S),S<l&&(i=requestAnimationFrame(M)))}function P(S,C,k=!1,N=!1){let O=!a;a={a:S,b:C,blind:k},b=g,g=[S,C].flatMap((y,E)=>y.steps.map(B=>({r:Yc(E,B,k),color:Qc(B,k)}))),O&&(b=g.map((y,E)=>({color:2,r:E<24?.672:.468}))),v=performance.now(),l=N||e?v:v+918,c=-1,T(),cancelAnimationFrame(i),i=0,s&&M(v)}function x(){if(n||!s)return;let S=Math.min(1840,Math.max(620,Math.round(r.getBoundingClientRect().width*Math.max(2,devicePixelRatio))));r.width===S&&o||(r.width=r.height=S,o=qc(S,u),a&&I(l))}let D=new ResizeObserver(x);D.observe(r),Promise.all([u.decode(),p.decode(),document.fonts.ready]).then(()=>{n||(s=!0,x(),a&&M(performance.now()))}).catch(()=>{r.classList.add("dial-disabled")});let F=S=>{let C=r.getBoundingClientRect(),k=(S.clientX-C.left)/C.width-.5,N=(S.clientY-C.top)/C.height-.5,O=Math.hypot(k,N);return O>.177&&O<.476?(Math.round(Math.atan2(k,-N)/Dt)+24)%24:-1};return r.onpointermove=S=>{S.pointerType!=="touch"&&w(F(S))},r.onpointerleave=()=>{r.matches(":focus-visible")||w(-1)},r.onclick=S=>{let C=F(S);C>=0&&w(C),t(C)},r.onkeydown=S=>{S.key==="ArrowRight"||S.key==="ArrowLeft"?(S.preventDefault(),S.stopPropagation(),w(c<0?S.key==="ArrowRight"?0:23:(c+(S.key==="ArrowRight"?1:23))%24)):S.key==="Escape"?w(-1):(S.key===" "||S.key==="Enter")&&(S.preventDefault(),t(c))},r.onblur=()=>w(-1),r.onfocus=()=>{r.matches(":focus-visible")&&c<0&&w(0)},{update:P,drop(){n=!0,cancelAnimationFrame(i),D.disconnect()}}}var $c=[["只补救","所有字段转数字。被退回才改，不建用例。"],["先人审","陌生字段先交人核对，不把结果写成用例。"],["只写用例","不设人审。收到退回才记成用例，下次先测。"],["人审并写","陌生字段先人审。退回和人工确认都写成用例。"],["再来才写","已知字段有错即记。陌生字段先人审，第二次遇到再记。"]],Kc=(r=1)=>{if(!Number.isInteger(r)||r<1||r>18)throw Error("续页试验的重复次数应为 1 至 18。");let t=0;return En(1).map(e=>!e.known&&++t<=r?{...e,field:"k3",title:"库位码"}:e)};function Oe(r=1,t=Zt.build){let e=Kc(r);return $c.map(([n,i],s)=>{let o=Tn(1,{...Zt,build:t,guard:s===1||s>=3,learn:s>=2,defer:s===4},e),{minutes:a,escaped:l,manual:c,learned:h,reused:u}=o.at(-1);return{label:n,rule:i,steps:o,minutes:a,escaped:l,manual:c,learned:h,reused:u}})}var wn=Array.from({length:12},(r,t)=>501+t),Cn=[502,505,508,511],us=r=>Number.isInteger(r)&&r>=0&&r<=7;function hs(r,t){if(!us(r)||typeof t!="boolean")throw Error("请指定夜班条件和版本。");let e=!!(r&2),n=!!(r&4),i=wn.map(o=>{let a=!!(r&1)&&Cn.includes(o),l=t&&a,c=e&&a&&!l,h=!(l||c),u=h&&n;return{room:o,stop:a,removed:l,fixed:c,pending:h,ring:u,failed:u===a}}),s=o=>i.filter(o).length;return{m:r,sync:t,clerk:e,line:n,trace:i,revoked:s(o=>o.stop),wanted:s(o=>!o.stop),manual:s(o=>o.fixed),wrong:s(o=>o.stop&&o.ring),missed:s(o=>!o.stop&&!o.ring),rang:s(o=>o.ring)}}function Jc(r){let t=hs(r,!1),e=hs(r,!0),n=t.trace.filter((i,s)=>e.trace[s].ring!==i.ring).map(i=>i.room);return{m:r,old:t,fresh:e,heard:n,distinct:!!n.length}}var Nd=[0,2,4,6,1,3,7,5].map(Jc);var Be="123456789ABC",jc=Be+"D",tl=Cn.map(r=>Be[wn.indexOf(r)]).join(""),el=[...Be].filter(r=>!tl.includes(r)).join("");var nl=Array.from({length:272},(r,t)=>t);function il(r){return[...el].filter((t,e)=>r&1<<e).join("")}var fs=Object.fromEntries([...jc].map((r,t)=>[r,1<<t])),sl=r=>[...r].reduce((t,e)=>t|fs[e],0),rl=nl.slice(0,256).map(r=>sl(il(r)));function ol(r,t){return r<256?[...t].filter(e=>rl[r]&fs[e]).join(""):r<264?t.slice(r-252):t[r-260]||""}function al(r=Be){let t=[];for(let e=0;e<r.length;e++)for(let n=e+1;n<r.length;n++)for(let i=n+1;i<r.length;i++)for(let s=i+1;s<r.length;s++)t.push(r[e]+r[n]+r[i]+r[s]);return t}var kd=al().filter(r=>!ol(256,r)).length;var cl=`
1 2 从讲者的工作经历辨认这堂课从哪里出发。经历交代了观察角度，具体论断仍要逐项验证。
1 3 课程把企业转型和估值放在同一个题目里。贯穿两者的问题是，价值究竟在什么条件下出现？
1 6 财报、人数与估值倍数是出发点。为什么还要给 AI 原生企业换一种观察方法？
2 4 先读一段带有职衔的履历，再看开篇对头衔的质疑。仅凭职位，能判断一个人在新团队里的贡献吗？
2 5 履历能列出一个人到过哪些组织。要理解他在其中做了什么，还需要看到哪些判断经他改变。
3 7 换一个提问方式。除了企业拥有什么，还要看这些资源有机会进入哪些工作，产生怎样的结果。
3 10 把「缘起」放进商业分析，要分别改写对企业、业务和价值的理解。三者都需要说清具体条件。
4 5 人员变动和头衔变化提供了提问的线索。追踪一个人现在审查什么、能改变什么，才能看到工作如何变化。
4 32 两处都把初级岗位的变化当作入口。把过去的招聘记录和向未来延伸的预测分开，再问经验怎样形成。
4 33 用员工构成、运行时长和提交量交叉检查人才叙事。几条曲线同时变化，仍缺少一条因果解释。
5 7 一位工程师的价值可能从亲手写代码转向设定方向、审查结果。看他参与的过程，才看得见这种迁移。
5 35 当机器承担更多重复认知劳动，初级同事从哪里获得练习核验、纠错和判断的机会？
5 71 从「写了多少」改问「放行了什么」。判断工作的质量，要观察人能否识别错误、改进验收标准。
6 7 相同的资产和人数，可以接入不同的反馈来源。比较两家公司时，补问谁更早看到下一次错误。
6 9 一把尺子背后有一组假设。用资产规模解释增长前，先检查投入是否稀缺、能力是否稳定、产出能否线性外推。
6 90 财报和人数没有直接度量学习。即使换成调用量、投入与库存，仍可能看不到经验是否改变下一次行动。
6 119 静态指标留下一个时间切片。把网络位置、反馈速度和经验复用补进来，才能比较切片之间发生了什么。
7 8 一个人换到另一个组织，技能还在，能调动的资源和触达的客户却变了。这是观察「依条件而显现」的入口。
7 15 用过程、位置、回路和涌现重读公司、人才、资本与价值，逐一辨认原先被当成固定属性的东西。
8 10 一种能力没有脱离环境的固定作用。具体分析时，可以列出必要条件，再描述它们在何时相遇。
8 11 把抽象的「无自性」拆成四次移除实验。分别拿走上下文、资源用途、流程和人的目标，结果还成立吗？
8 65 技能可以储存，也可能过时。人在新情境中建立联系、补进判断的能力，怎样与旧技能的价值分开观察？
9 10 若均衡、稀缺等前提只在部分场景成立，动态的条件组合能解释哪些原来难以描述的变化？
9 15 一组假设谈资源和市场，另一组谈公司和人才。要挑战旧结论，先标明究竟变了哪一条前提。
9 46 单次调用便宜，整项任务仍可能很贵。用返工、审查与工具费用检验「边际成本很低」的适用范围。
10 11 把企业看成关系网络之后，可以追问模型的能力、资源和产品形态，分别依赖哪些具体连接。
10 12 条件聚合如何产生一次结果？把可能性、促成它的相遇和可以观察的变化，分三步写出来。
10 16 选择一家公司，分别从所有权和参与的关系来描述它。两种描述各能预测什么，又各自遗漏了什么？
11 12 给同一模型换一个上下文，结果可能改变。把模型放在「因」的位置，补出让能力显现的「缘」。
11 37 同一组技术接口可以被编排成不同产品。客户意图和业务流程变了，能力出现的形式也会变。
11 78 公共模型和自有部署各有什么价值，取决于数据边界、任务频率和可接受的成本。先定条件，再谈形态。
12 13 一次相遇产生结果。若结果能回到下一次，才有递归可谈。时间拉长之后，还要扣掉失效的条件。
12 20 把一次因缘果放进连续工作。结果经记忆和学习改写下一次行动，它就成了新一轮的条件。
12 64 一线客服已有经验，客户报错让它遇到一个具体问题。哪条通向产品组的连接，能让下一版发生变化？
13 14 用资产、流速、位置与递归追问四个概念如何被观察。符号提供线索，仍要定义可测量的口径。
13 17 一条能持续接收反馈的关系，可能比短期功能优势更难复制。也要问什么变化会让它失效。
13 91 递归生成与加速折旧指向相反的方向。存量方程把它们写成生成项和减项，净变化取决于两项的大小。
14 30 看回路时，分别问传回来什么、传得多快、经谁改判、改判能保留多久。把符号翻译成可观察的问题。
14 91 两页都写到资产 M。先分清描述价值的直觉表达与刻画存量变化的微分方程，两组参数没有现成换算表。
14 119 网络位置、反馈速度和递归深度需要各自的观测口径。给估值增加这些维度之前，先说明证据来自哪里。
15 16 用相同对象作两次描述，能看出企业的边界如何从所有权延伸到客户、专家和协作者的关系。
16 17 按资产比较时，护城河可能是独占资源。按关系比较时，还要检查对手重建同一反馈网络的难度。
16 29 把对公司的两种理解带到岗位、流程和竞争中。哪种解释能指出下一处真正值得修复的连接？
17 18 标准化、连接、持续演化，对应三种组织能力。能把反馈写回流程，才可能让竞争优势延续下去。
17 24 一张专家网络如果能支持多段业务，复制单个应用就未必能复制整套能力。关键在不同业务共享了什么。
18 19 生命系统是课件的组织比喻。可以检验的部分，是企业是否持续感知外部变化、学习并改写行为。
18 59 从机器到网络再到生命系统，观察组织的办法也要变。沿判断、数据和执行轨迹走一遍，检查反馈能否回来。
19 20 把持续感知、学习、演化拆到具体流程里。行动产生什么结果，记忆又保存了哪些能影响未来的内容？
19 21 若交互经验能成为学习材料，先要有能返回结果的环境。哪类反馈能让系统判断自己上次做得好不好？
20 21 经验从哪里来？系统先行动，环境给出后果，再把这对记录带回学习过程。这里还需要明确验收标准。
20 22 从行动走到记忆只是半圈。失败要被识别、修正和复测，才可能降低下一次处理同类问题的成本。
20 50 企业生命环强调持续学习，价值闭环强调本次验收。先有可判好坏的结果，才知道该把什么经验带回去。
20 98 把记忆接回执行是一处关键分岔。同样完成一单，一条路只留下输出，另一条路改变了下一轮输入。
21 22 从环境中取得的记录，经过筛选和核验才可能成为经验。下一轮行为真的变好，是更有力的证据。
21 26 科研实验提供了一个具体环境。研究假设、实验后果和修订理由，能否帮助下一轮缩小搜索范围？
21 28 对话记录、工作流改进与模型自我改进是不同层次。分别查清下一轮的输入、策略或模型参数，究竟改了什么。
22 23 专家标出一次错误，留下的评判依据可以用于筛选下一位专家或评估下一份输出。两次用途都需要复核。
22 62 把高手的一次纠正留成经验，要同时记住输入、错误、正确结果和适用条件。再换一个样本试一次。
22 100 把经验复用落实到投研。交付报告之后，分析方法和决策规则能否在下一个项目上重新运行？
23 24 两次业务用到同一批专家，还要追问有没有复用筛选标准、评测记录和合作信任。共享名单只是第一步。
23 32 当模型能生成候选结果，能辨认专业错误的人就成了重要反馈来源。新手怎样成长为这种判断者？
24 25 用业务扩张检验网络复用。若每个新场景仍从头购买人时，曲线增长还不能说明边际工作量下降。
24 103 一张专家网可以支持工具、代办服务或直接运营。交付方式变化，也会改变反馈能否回来以及谁承担错误。
25 43 从按人天、席位收费转向交付结果时，务必分开记成果、全成本和可复用资产，避免把三者算成一笔收益。
25 46 一个高产出费用比能说明调用效率。若想证明交付模式可持续，还要计算客户验收、人工监督与返工。
25 103 谁按结果收款，谁拿得到结果反馈，谁承担错误损失？把这三件事写进同一份业务模式比较。
26 27 科研实验和跨场景智能体都需要外部结果来纠错。两种场景里，反馈的速度和可信度有什么不同？
26 28 一轮科研实验改善下一轮设计，与一个系统改善自身能力，分别需要哪些可复现的过程证据？
26 50 从研究假设到实验读数，也可以按触发、行动、产出和对照来检查。结果若无法复现，闭环缺在哪里？
27 28 面对还没有成熟产品的团队，先把创始人经历、已有实验和未来能力设想分开，再问资金要验证哪一项。
27 86 智能体跨到物理环境，模型的一次输出可能触发设备行为。延迟、断网和人工接管需要提前写进验收条件。
28 109 资本可能在第一笔收入前进入。对尚在探索的团队，什么事件能让原先的能力假设更可信？
29 30 把人才、流程、位置、智能体与竞争的五条命题，逐一落到能观察的反馈路径上。
29 39 如果团队能随任务重组，负责传递信息的人可能变化。最后谁能取得真实反馈，谁能修改工作方式？
29 64 同一个客服，从职级看处在一线，从信息流看却能连接产品、客户与增长。两个位置解释了不同的贡献。
30 42 把流动和协作写成可以记录的指标。处理量、验收通过、专家改判和复用各描述回路的不同部分。
30 31 从企业层面的五条命题转到一项具体工作。多小的业务单元，才有可能独立接收反馈并改进自身？
`,ll=`
31 32 新的业务单元得有人定义目标和承担责任。经验与隐性判断会在哪些任务里重新变得重要？
31 47 沿着产品、可验证的流程和独立运行的主体三层往下找，才能说清团队究竟把什么工作交给了智能体。
31 76 把业务交给能持续行动的主体，就要追问运行环境、数据与停机权在谁手里。组织问题由此延伸到技术安排。
32 33 对照经验需求的叙事与岗位、提交量等指标。样本来自哪类公司和哪个时期，能不能外推到整个行业？
32 62 资深同事的隐性经验什么时候能被别人复用？挑一次具体改判，把当时看见而新手遗漏的条件记录下来。
33 34 提交量上升和初级岗位变化，只能说明部分工作出现迁移。接下来需要逐项确认，谁开始承担审查责任。
33 42 工作量和验收质量是两种读数。智能体可以连续运行更久，还要看通过率、改判率和后续复用。
34 35 先把重复执行与创造性判断分开。任务转移给机器以后，定义标准、验收和纠错仍各需责任人。
34 38 当生成候选方案更便宜，人的工作更多落在说明意图、识别意外和决定哪些结果值得继续追踪。
34 40 把「人还负责什么」写成三项具体权力。谁定目标、谁准许行动、谁可以拒收？
35 36 用任务替代岗位作为观察单位。一个初级岗位里，录入、排版和应对一位焦虑的客户，自动化条件并不相同。
35 71 如果初级执行机会减少，学习判断就要另找练习场。让新手先独立审查，再与专家的改判理由对照。
36 37 拆开业务动作以后，才能判断哪些可以交给接口调度，哪些仍要回到客户意图和例外判断。
36 55 把宽泛岗位拆成窄任务，只解决了边界问题。再检查谁验收、如何核算，以及什么情况下必须停下。
37 38 客户只说想达到的结果，系统还得知道不能做什么。把意图译成可执行任务时，一并写下验收标准。
37 73 意图要经过工具调用、上下文管理、记忆和核验，才能落实到客户的一张表。哪一层最容易丢失原意？
38 40 一个方向只有落到目标、权限和验收，才足以指导行动。把模糊的「做好一点」换成一条可拒收的标准。
38 69 意图拆成并行分工时，各支任务要共享同一个验收目标。谁负责发现局部最优之间的冲突？
38 74 看见意料之外的答案以后，要不要放大它？把提出更多候选与挑选下一步方向分开，品味才有用武之地。
39 40 团队可以围绕项目重新组合。任务归谁、谁能改权限、交付由谁签收，仍要有连续记录。
39 68 层级减少会把哪些协调交给系统，哪些仍靠人？用一次跨职能项目检验新的组织图是否真的更快。
40 41 进入客户现场的工程师要弄清三件事。客户要解决什么，允许系统动什么，由谁确认已经解决？
40 56 把授权落实到身份、数据、工具、预算、时限与日志。即使验收通过，也不能自行越过原定权限。
40 75 组织保留验收权，个人保留否决权。两者都要求在看到机器建议之前，先有自己的判断标准。
41 42 驻场的意义要靠业务结果检验。模型演示以外，记录几次验收、几次改判、几次真正用到了旧经验。
41 64 从真实现场取得的问题，能不能走到有权修改系统的人手里？客服和驻场工程师处在不同的连接位置。
41 121 把驻场工作放进时间表。诊断、共同设计、并行试验和后续修订，各应留下什么交付证据？
42 43 验收率解释交付质量，改判记录暴露监督成本，复用记录支持资产判断。试着把它们分到三本账里。
42 45 自主程度提高之后，要同时看到质量、协同与监督成本的变化。专家改判记录能帮助暴露隐藏的工作量。
42 107 把管理指标放进九十天试点。第一阶段先登记分母、样本和版本，后面才有可比较的改判率。
43 45 协调效率和判断质量改善，可能仍抵不过人工监督成本。把每次复核的时间放回成本账里。
43 46 Token 费用只占成本账的一行。把返工、复核、工具一起算入，就能检验模型调用效率能否转成单案收益。
43 98 同样一单工作，交付物可以完全相同。资产账只登记真正能回到下一次执行的规则、样本和方法。
43 100 用一份研究报告练习分账。客户收到的是报告，团队花费的是人时和工具，留下的可能是可复查的方法。
44 45 一个人能够统筹更多工作，仍要看他需要监督多少例外。把协调节省和监督支出放在一起比较。
44 66 创业者与独立业务负责人都可能调度许多智能体。能协作的数量，与能持续交付并承担风险的规模，是两个问题。
44 70 个人能否独立完成一轮业务，要追踪他的判断如何变成作品、得到外部反馈，再改变下一轮选择。
45 55 要核算自治带来的价值，先划清单元。否则一个团队节约的时间，可能只是移到了另一个团队的复核台。
46 80 按调用付费和自有算力的成本结构不同。比较同一批验收通过的任务，摊入设备、维护、空闲和能源费用。
47 48 一个产品演示成功，说明某项功能可以交付。闭环还要证明效果能重复，主体还要能应对新问题。
47 49 给产品、方法和主体各找一个位置。鱼竿可以交付，捕鱼方法要经结果检验，渔夫能据此修订做法。
48 50 要从演示走向验证，先补上触发条件、可控动作、可观察结果，再拿同口径对照检查净改善。
48 51 把演示成熟度和价值证据标在两个方向上。做得精致但没人再用，和纯手工却有人持续购买，会落在不同位置。
49 51 决定是否打磨鱼竿之前，先看捕鱼方法在什么水域、什么条件下能够反复奏效。
49 57 工具、闭环、主体是三种不同的分析对象。主体可以换工具、修订流程，仍需对业务结果负责。
50 53 触发、动作、产出与验证给出闭环骨架。实践时还要补上假设、停止条件和下一轮怎样分流。
50 114 六个商业事件各自验证什么？从访谈到付费，每一步都应预先说明要观察的结果与判定门槛。
51 52 产品没人买，可能是问题定义错了、方法无效，或流程根本没有接通。先定位未知，再决定下一场试验。
51 58 一条手工闭环也可能有价值。先证明值得重复，再决定产品化能否降低成本、减少错误或扩大覆盖。
52 53 若问题、方法和连接的未知不同，试验假设也应不同。把这次要排除的可能性写在第一行。
52 63 有时需要补一次示范，有时要换一组输入，有时必须重选目标。先找出系统到底卡在哪里。
53 55 把一次手工验证交给可独立运行的单元前，逐项核对任务边界、授权、核算、复用和停止条件。
53 107 七步回答一轮试验怎样做，九十天计划回答各阶段何时留下什么证据。两种尺度共用同一份基线。
54 55 独立目标和完整反馈怎样落地？用三单核查逐项检查，哪些结果能自行交付，哪些例外必须有人接手。
54 57 主体要能接收反馈、与其他单元协作。工具即使很多，仍要说明到底谁负责让价值闭环持续运行。
54 99 从可独立行动的主体再往里看。它调用哪些资源，积累什么经验，又如何防止这些经验失效？
55 56 「能独立做」必须有边界。拿一份金额不符的发票试一次，系统应该留证、转给谁、在哪里停下？
55 107 把八项条件放进三段试点。先划边界，再做隔离试跑，最后用日志核对资产是否入库、是否被复用。
56 87 智能体需要可辨认的身份，才能追查它在什么授权下调用了什么工具、处理了哪份材料。
56 88 即使引入外部模型会诊，原有的数据和权限边界仍然有效。先确认允许发送什么，结果回来后由谁复核。
57 58 单个闭环如何变成组织？沿着一个单元的交付往下看，是否还有另一个单元把它当成输入。
57 99 从产品、闭环、主体三层走到智能单元内部，具体检查资源、能力、经验积累和耗散由谁管理。
58 59 一个单元的结果能不能进入下一个单元，比画在组织图上相邻更重要。沿真实数据与判断轨迹检查连接。
59 60 从一次指令走到跨岗位的组织记忆，中间至少要留下可迁移记录，并给下一个岗位使用它的权限。
59 68 把一次跨部门决策画成路径。固定部门图和临时协作图里，哪张更能解释任务实际如何推进？
60 61 个人保存的经验，只有能跨岗位验证与复用，才有机会改变业务单元，甚至引发战略重审。
60 62 个人记得一次纠错，和另一个人能独立照做，之间隔着一次清楚的示范、记录与复测。
61 64 多次客服来电指向同一个麻烦时，可以把问题从「怎样修功能」上移到「客户为什么必须用这个功能」。
61 68 分散任务能并行，目标冲突却要向上反馈。哪一级有权根据一线证据重新定义经营目标？
62 63 在流程断点接入专家，是人参与的一种方式。如果多次示范仍无改善，检查是否要补新条件或重选目标。
62 72 让系统在拿不准时主动求助。人给出的示范要包含理由和边界，才有机会在下一次减少同类求助。
62 98 专家这次纠正了系统。查看下次执行日志，确认纠正结果有没有进入输入、改变动作并通过验收。
63 64 谁能尽早发现重复投诉，谁能带入没见过的客户，谁能重定目标？这三件事常常分布在不同岗位。
63 74 增加新条件可以打开发散空间。但到了选择方向的时候，候选再多也需要一条收敛标准。
64 65 同样的客服技能，换到能影响发布测试的位置，作用会改变。把历史经验与今天能够促成的连接分开看。
65 105 个人经验会被新情境淘汰，团队也会因关键成员离开而丢失知识。哪些判断已经能由第二个人复现？
66 67 一个具体小团队案例可以说明协作方法，无法单独证明未来企业的规模分布。把案例与预测分栏记录。
66 68 用更少的人完成更大规模的工作，需要把高层目标拆成可并行、可验收、可接管的任务。
67 69 看一个人组织多条工作流的例子。哪些任务可以独立推进，哪次风险判断必须等负责人回来？
67 70 把一人企业的案例放入个人闭环，逐项定位原始判断、执行分工、外部验证与经验留存。
68 69 组织结构可以随项目移动，协作仍像合奏一样需要节拍。谁来拆谱、确定入口并检查各部分是否合得上？
69 71 并行放大了产出，也放大了验收压力。先决定哪些结果必须由人审查，再安排谁负责监控与纠正。
70 71 品味进入执行，市场给出反馈。系统接下来该接受哪条反馈，又有哪些意见必须由负责人拒绝？
70 75 保留个人判断的最早证据，可以从写一份初稿开始。再记录哪些外部建议改变了它，以及为什么。
71 72 当系统主动提问，人从持续发指令转为判断关键例外。试着找出上一次不得不停下求助的时刻。
71 74 生成、监控和训练都能产生候选。判断力体现在选中什么、拒绝什么，以及是否能解释选择标准。
72 73 如何让系统知道何时求助？把工具、记忆、验收条件和人的接管入口写入同一个运行环境。
73 77 即使能取得模型权重，也需要上下文、工具、评测和维护机制，才能把模型变成自己的持续工作能力。
73 99 智能内核负责部分判断，周围的工具和反馈路径决定它从哪里拿到资源、更新什么、如何发现失效。
74 75 在展开更多可能性之前，先留下人的原始判断。最后比较意见时，哪些分歧值得保留？
75 76 认知主权追问谁能否决，技术主权追问谁能控制运行条件。两个问题都要回答，才知道决定权是否真能行使。
75 81 保有独立判断还需要可以执行决定的条件。能否停止调用、限制数据流向、换一套系统继续工作？
76 77 技术栈的控制权可以逐层检查。权重能否获取，数据能否保留，工具和学习记录能否迁移？
76 81 把主权问题从口号拆到现场。谁控制算力，网络中断时怎么办，长期费用和数据责任由谁承担？
77 78 权重是否开放，与谁能访问数据、谁为长期运行付费，是几项需要分别核对的决定。
77 79 后训练或蒸馏可以尝试迁移能力。要证明学生模型接得住任务，仍需要本地样本和独立评测。
78 80 模型可以放在不同地方运行。把一次调用成本与长期持有成本分开，再带入同一批任务比较。
78 81 决定部署位置之前，同时列出数据边界、延迟、可用算力与可承受的总费用。
79 82 教师模型能做的事，学生未必都学会。让常驻模型先处理通过本地评测的窄任务，难题保留会诊路径。
79 88 能力迁移和运行时分流是两件事。分别写清模型怎样获得能力，实际请求又怎样决定去向。
80 81 自托管把部分成本变成持有成本。只有把闲置、电力和维护一起摊入，才能比较持续运行的代价。
80 106 增加本地算力之前，确认反馈渠道、流程摩擦和任务质量是否已经得到处理。否则新增资源未必能留下资产。
81 83 把四个检查问题带到十二个场景，同一条延迟或隐私要求，在家庭、内网与设备现场会有不同分量。
82 88 高频任务常驻运行，长尾难题按需会诊。二者之间需要清楚的分流规则、信息边界和结果复核。
82 85 在企业内网中选一项稳定高频的工作，再挑一个真正需要会诊的例外。两者允许离开内网的信息相同吗？
83 84 从个人与家庭切入，区分长期保留的记忆、设备需要的即时响应，以及偶尔需要扩展的研究能力。
83 85 换到企业，使用者和数据所有者可能不同。部门班组、风控与研发的授权范围要分别说明。
83 86 边缘现场把延迟和断网问题推到前面。逐一检查本地判断失灵时，什么功能可以停、谁来接手。
83 87 从个人助理走到基础设施，设备和智能体可能拥有自己的运行身份。哪几条记录能把动作追溯到责任人？
84 85 比较个人研究助理与部门知识库。一个人可以同意保存的记忆，换到多人协作时需要谁授权？
84 100 研究助理保存一篇报告，也可以保存可复现的检查步骤。换一家公司后，哪一部分还能独立使用？
85 88 内网常驻系统需要外部会诊时，先在本地筛掉不能出域的信息。无法合法分离的部分由内部人员处理。
86 87 设备在现场自主行动，要知道谁在控制哪台设备。身份与日志让异常发生后的接管有迹可查。
86 88 如果网络中断，哪些判断必须在现场完成？预先规定本地能力不足时的安全停止或转交方式。
87 88 一次请求经过常驻与外部服务时，身份、信息范围和授权要能一起追踪。外部建议回来后仍需本地验收。
`,hl=`
88 99 在智能单元内部，区分外部借来的能力与团队能持续控制的资源和经验。换掉会诊服务后，还剩下什么？
89 90 要给 AI 原生企业定价，先检查常用的代理指标。调用次数、收入和投入各自看不见哪些未来变化？
89 109 成熟业务可以观察多年财务数据，初创团队往往只有零散验证。两类企业应该用相同的时间刻度吗？
89 119 估值讨论有两类观察对象。先盘点已经拥有的资源，再追踪企业更新这些资源的能力。
90 91 任务量不等于资产净增量。生成项看投入能转成多少新资产，耗散项看已有经验正在失去多少。
90 97 统计完成量和财务快照都有盲区。它们能记录本期做了什么，却未必能解释学习结果如何影响下一期。
90 98 两支团队交付同样多的任务。若只有一支留下可复用的规则，下一单所需的投入会从哪里开始分化？
91 94 用政企项目理解耗散项。每次基座变化后，原有部署、接口与规则中有多少必须重做？
91 95 外部市场和平台变化也会让经验失效。什么证据能区分渠道冲击与内部流程本身的退化？
91 99 把方程放回单元内部。算力与数据、智能内核、回流关系、已有存量与耗散，各自怎样进入工作？
91 101 保持其他条件不变，改变已有存量的指数。再比较当前生成量与损耗，才能判断下一刻到底增长还是下降。
91 102 存量曲线看已经积累多少，增长率曲线看下一刻多快。复算前必须给出起点、参数和时间单位。
91 105 耗散按已有存量发生。版本变化、市场漂移或关键人离开，分别可能让哪些规则失效？大修率只能提供线索。
91 120 先看运行一侧能否留下资产，再找商业验证。存量 M 可以支持新试验，但不会自动兑换成估值增量。
92 93 比较两条商业路径时，把经营结构和市场反应分开记录。短期价格变化本身无法判定哪条路更可持续。
92 94 沿智谱的课堂案例看定制交付。项目结束后，哪些接口和流程仍能带到下一家客户？
92 95 沿 MiniMax 的课堂案例看消费端增长。外部渠道和用户习惯变化时，原有传播优势能留下多少？
92 103 模型能力接近的企业，也可以处在不同商业位置。比较它们各自掌握的结果反馈与承担的交付责任。
93 96 把课件对市场变化的解释改写成观察清单。下一次披露哪些数据，才足以支持或推翻原有判断？
93 110 价格本身会变化，业务证据也会变化。先给验证事件标时间，再核对市场表现，不把先后顺序直接当成因果。
94 95 对照两类损耗。技术迭代可能淘汰内部定制，外部平台变化也可能打断分发。两者需要不同的应对证据。
94 96 从项目交付转向平台复用的叙事，需要检查续约、标准模块复用与收入结构有没有一同变化。
94 105 基座升级后大批定制需要返工，是一种值得跟踪的耗散信号。统计时要保留具体版本和失败原因。
95 96 对消费产品的传播假设，可以用留存、付费结构、地区分布和平台环境的连续记录来检验。
95 105 即使模型没有更新，客户需求与分发条件也可能改变。如何识别旧策略已不再适用？
96 113 给观察项预先写好三种解释。哪些数字支持原判断，哪些只是尚未有数据，哪些构成明确反证？
97 98 财务记录可能已经确认本次交付，却没有单列刚形成的一套可复用规则。去下一次任务的输入里寻找它。
97 110 财务报表按时点呈现。两张表之间，客户访谈、首次付费或失败试验可能已经改变了对未来的判断。
97 119 把现金流、资产和经营风险留在表内，再补记验证发生的时间和复用能力。两组信息解决不同的盲区。
98 99 从一条具体回流路径辨认单元结构。结果放在哪里，谁来筛选，下次哪个环节会读取它？
98 100 报告可以交给客户，尽调流程却能回到下一轮。打开下个项目的工作底稿，检查是否真的复用了它。
98 106 若结果不能回到输入，单纯扩大调用规模主要增加交付量。先修补回路的建议，可以用同样投入作对照。
98 120 一条反馈把工作经验带回运行，另一条反馈把市场验证带回资源配置。找出两者接触的那次真实交付。
99 100 用一项投研工作给智能单元填入具体内容。资源、智能内核和可复用方法各指什么，分别由谁维护？
99 104 一个单元即使具备工具和知识储备，也可能因组织摩擦、知识失效或低效投入而无法持续改进。
100 101 复用一份模板，和利用旧方法发现新规则，是两种不同的积累。要估计派生程度，还需要多轮运行记录。
100 103 同一套投研方法，做成工具、交付研究结果或自营使用，回流的反馈和承担的风险各有什么变化？
101 102 把不同递归指数代入同一组初始条件，再读八季曲线。区分图中可见的趋势与尚未给出的完整参数。
101 103 业务位置会影响可取得的反馈。仅凭「工具」或「自营」这样的名称，无法确定递归指数有多大。
101 104 即使已有资产能够派生新资产，组织摩擦和耗散仍可能抵消新增量。当前是否跨过门槛，要实际计算。
102 107 把八季度模拟与九十天试点并读。短试点先检查口径和可观测性，不能凭少量数据断言两年真实走势。
103 104 同一技术能力搬到另一种商业模式，审批、反馈权限和客户协作可能都变了。哪些摩擦会改写结果？
104 105 从一次运行中断追溯原因。流程太慢、经验过期、投入用错地方，需要分别留证。
104 106 面对增长停滞，先定位故障。反馈缺失、转换摩擦和资源不足分别对应不同的投入顺序。
105 107 试点日志里单独记录人工大修、资产入库和资产废弃。用改判比例直接替代方程里的耗散系数会混淆口径。
105 108 管理耗散需要一次次复核。哪些规则即将过期、谁能宣布停用、哪个样本会触发复查？
106 107 要检验投入次序，可以先固定样本和算力，只改反馈通道，再看同口径任务的复用与返工有何变化。
106 108 在追加资源前，用三个问题检查基础条件。资产是否真的形成，试错是否隔离，失效是否有人处理？
107 108 把三项管理问题放到九十天日历上。设定基线、隔离运行和复核去留时，各要留下哪份证据？
107 121 九十天试点是测量节奏，共创工作坊是协作安排。把两份日历对齐，明确每次现场工作要验证什么。
108 109 小企业形成了可复用资产，还要证明它能带来外部结果。下一次付款或续约会验证哪条关键假设？
109 110 在从零到一的阶段，时间可能平静很久，某次验证却会突然改变预期。把事件时间和报表日期分开。
109 114 从早期团队的关键未知出发，按需求、上线、首单、复购、获客和口碑，给每个阶段配一条可检查的证据。
110 111 要保留验证发生的时点，可以把固定增长率改成随时间变化的贡献，再累计这些贡献。
110 113 在事件轴上标三类时刻。取得新证据、没有新证据与收到反证，不能共用同一个符号。
111 112 从连续复利走到事件积分，核心是把固定的相对增长率换成随时间变化的 EI，再对累计值取指数。
111 116 案例把连续时间切成六个月。每月数字代表该段对数增量，把它们加起来后再取指数。
112 113 EI 的符号描述本次证据改变判断的方向。没有进展和假设被推翻，分别对应零与负值。
112 115 把六个对数增量加到 1.75。用起点 500 万元乘以 exp(1.75)，读数约为 2,877 万元。
112 120 估值环记录新证据如何改变预期。只有资源真的获得、投入、形成新交付，这条线才会回到运行环。
113 114 将同一验证设计成三种结果。复购达到预期、还没拿到数据、客户明确不再购买，会支持同一个方向吗？
113 118 停在首单意味着后续增量为零。如果出现明确的复购失败证据，还应另试一个负值情境。
114 115 逐项核对事件和数值。课件给了每个事件的示范权重，仍需另外解释为什么本企业的证据值这么多。
114 117 付费、复购、获客和口碑提供不同层次的证据。确认需求存在之后，继续检查能否重复与扩张。
115 116 从表格取未舍入增量，分别重算第三个月的 0.60 和第六个月的 1.75。这样能避免逐月舍入造成偏差。
115 118 把后三项增量清零，保留前三项。两条路径的终值相差 exp(1.15) 倍，约为 3.16 倍。
116 117 用表格检查乘法链。一次验证改变了下一次使用的基数，相加的是对数增量，连乘的是增长倍数。
117 118 拿掉后三次验证，就能看见从付费到持续购买再到可扩张性，对这个示例的累计影响。
117 120 一次复购是市场给出的证据。要让验证回到企业运行，还得追踪由此获得的资源究竟投向了哪里。
118 119 在同样的六个月里，验证速度不同，示范模型给出的终值就不同。再用现金流和风险检验这种判断。
119 120 把反馈速度、网络位置和递归深度放在运行环里观察，再从验证环寻找它们能否支持价值判断的证据。
120 121 双环怎样落到业务现场？选一笔可验收的交付，记录它留下的经验、引发的客户反应和后续投入。
121 122 一场共创之后，团队能独立重做哪一步？让每位参与者用自己的案例回答，比只核对术语更有用。
121 123 课程结束时，给现场共创留一个具体入口。下周选哪一单、由谁验收、怎样知道它改变了下一次？
122 123 课件在尾声安排了测评。合上课件，把最难回答的一题变成下一轮要追踪的问题。
122 75 一次测评也可以练习独立判断。先写自己的答案，再打开解释，看哪条证据改变了原有看法。
123 108 把课堂收尾变成一次经营检查。这次工作留下了什么，下一次怎样试错，什么时候应停用旧经验？
`,Rn=new Map,ds=Array.from({length:124},()=>[]),ps=(r,t)=>Math.min(r,t)*128+Math.max(r,t);for(let r of[cl,ll,hl].join(`
`).split(`
`).filter(Boolean)){let[t,e,n,i]=r.match(/^(\d+) (\d+) (.+)$/),s=+e,o=+n,a=ps(s,o);if(s<1||o<1||s>123||o>123||s===o||Rn.has(a))throw Error("Invalid reading link "+s+"/"+o);Rn.set(a,i),ds[s].push(o),ds[o].push(s)}var Vd=Rn.size;var ul=`智启未来 · 心驭 AI|课程从 AI 原生企业的转型路径讲到估值模型。2026 年 12 月 9 日，北京。|檀林 商业创新课
讲者 · 檀林|北大汇丰商学院创新创业中心实践导师，未来实验室创始人。|微软加速器 海创汇
缘起经济学|开篇的问题是 AI 时代如何理解价值。|价值范式
为什么放下头衔|课件以 Anthropic 的人才流动与初级岗位趋势设问。图中的延伸线是预测。|MTS CTO 诺奖 Tom Blomfield Karpathy
头衔与回路|当工程师的重心转向指挥和审查，参与了哪些反馈回路就值得追问。|Claude 80% CTO
三把旧尺子|同一份财报、同样的组织规模，可能掩盖了完全不同的学习能力。|财报 组织 估值
从拥有到参与|组织是条件的临时组合，人才在回路中发挥作用，价值在关系中出现。|涌现 无自性
把链路当作分析单位|公司、头衔和能力的作用随条件改变。这里的「空」仍允许具体分析。|性空 缘起 无自性
五项受挑战的假设|课件质疑以稀缺、静态均衡、理性人、边际成本递增、固定资产解释所有 AI 业务。|经济学
缘起的三个改写|把商业看作条件聚合，价值看作生成过程，企业看作关系网络。|Dependent Origination Economics 金刚经
AI 的四层空性|本体、资源、形态与意义分别依赖上下文、任务、流程和人的目标。|空性 能力 API 插件
因、缘、果|已有能力提供可能，场景和规则促成连接，结果要能被观察。|因缘果 第一因
四个核心概念|关系本体、递归生成、加速折旧、非线性涌现，构成四个观察角度。|Vi 折旧 耦合 密度
资产、流速、位置与递归|M 留下了什么，D 多快回来，P 连到哪里，r 能否复用。此页是直觉模型。|MDP M×D×P (1+r)^t
工业时代的四个隐含假设|把公司看成过程，人才看成网络位置，资本看成回路，价值看成涌现。|资产 实体 存量
两种观察立场|比较公司、人才、价值与资本在两种框架下的含义。|自性 空性 Token
认知重构|从竞争、价值、企业与护城河四个方面比较实体和关系两种视角。|网络韧性
机器、网络与生命系统|企业形态的三次变化分别强调标准化、连接和持续演化。|工业 互联网
生命的三个判据|用持续感知、学习、演化去检验「企业像生命」这个比喻。|持续 进化
企业生命环|感知、行动、记忆、学习、演化，对应智能体、工作流、知识、模型与演化系统。|Enterprise Life Loop Sense Act Memory Learn Evolve EOS LLM
从数据到经验|课件借 David Silver 的研究讨论如何从交互中生成经验。|经验型企业 Experience Enterprise 经验时代
经验复利|一次试错经过反馈、提炼和复用，才有机会成为组织资产。|Experience Compound
Mercor 与专家网络|借专家匹配、模型评估和反馈，追问专家网络为何能够复用。|人才 RLHF 估值 100亿
嵌套的 S 曲线|课件把标注、AI 招聘、专家即服务画成同一网络衍生的多段业务。|Mercor EAAS S曲线
人天、座席与结果|只卖时间或席位可能难以积累模式。要看交付能否沉淀判断并降低下一单的成本。|SaaS AaaS Pattern Capital 认知本体
科学发现的回路|课件以 Discovery Loop 为例，提出科研判断能否缩短下一轮探索。|Jeff Dean AI for science
跨越数字与物理|课件以 Pragmatik Labs 引出早期团队与下一代智能体的价值问题。|林俊旸 语用科技
递归自我改进|课件通过 Recursive 追问，产品问世前资本究竟在押注什么。|融资 估值
五条关系命题|人才、流程、战略位置、AI 与协同质量被放在同一套系统视角里。|五大定律 核心竞争力 文明竞争
经营连接|用链路、流速、网络、驱动与耦合，复述前一页的五条命题。|头衔 护城河
最小自主智能体单元与主权 AI|第二部分从人的工作变迁，走向可独立核算的智能体单元。|MAAU
工作经验的再定价|从招聘变化讨论经验、隐性知识与复杂协调的价值。|学历 能力 裁员 Harvard Deloitte
Anthropic 的岗位变化|课件展示初级员工占比、智能体时长与代码提交量。指标变化本身不能证明因果。|Junior 6x 5x
人将成为什么|技术能力改变时，人的责任和判断权也需要重新安排。|工具 主体
重新定义初级工作|分离重复认知劳动与创造性判断。自动处理仍然需要核验。|结构化工作流 数据处理
把岗位拆成任务|区分录入、标准排版等规则任务与需要共情、战略判断的任务。|原子化 人机
从界面到意图|让智能体调度能力接口，重写客户、价格与产品三张表。|任务路由 机器验收
意图架构师|清楚地说出意图，识别意外模式，并判断哪些结果值得放大。|校准 感知 管理者
组织液化|对照层级制与围绕项目重新组合的团队，讨论中间协调层的变化。|好莱坞 倒T
不能外包的三项权力|定义任务、授权行动、验收结果。Agent OS 负责串起任务、状态、权限和审计。|控制平面 任务定义权 行动授权权 结果验收权
进入客户现场|FDE 把模型与真实场景连接起来，让业务过程能够回传反馈。|Palantir 前沿部署工程师 集成
四项管理指标|有效智力投入、验收通过率、专家改判率、经验复用率，分别回答不同问题。|Token 智能体群 组织记忆
五步与三本账|拆解、并行、对抗、裁决、入库。成果、成本、资产需要分开记。|任务架构师 验收负责人 经验资产馆长
组织与个体|课件推演了创始人与可独立闭合业务的个体这两种角色。|超级个体 大解绑
智能体经济价值|用自主程度、决策质量和协调效率的乘积，除以人工监督成本作概念比较。|数字员工 Agent Coordinator
Token ROI|业务价值产出除以 Token 消耗成本。衡量整个业务还需补上复核与返工。|单位任务成本 经营指标 ARR NRR
业务的最小单元|区分产品载体、价值闭环与自主运转闭环的主体。|MVP MVL MAAU
可用与有价值|一次成功演示没有回答效果能否重复，也没有回答谁来改进。|MVP 验证
MVP、MVL、MAAU|鱼竿、捕鱼方法、会改进方法的渔夫，对应物、环与主体。|最小可行产品 最小可验证闭环 最小自主智能体单元
价值闭环的四环|感知要有触发信号，行动要可控，产出可观察，验证要有对照。|MVL Perception Action Output Verification
产品与闭环坐标系|横轴看 MVL 是否成立，纵轴看产品化程度。先手工证明价值，再考虑产品化。|精益创业 MVP MAAU
三种未知|先判断问题出在哪里，再选择定义、验证或连接的循环。|Define Validate Connect 设计思维
MVL 七步构建法|假设、感知、动作、度量、终止、试运行、迭代分流。先人工跑通。|最小可验证闭环
什么算自治主体|独立目标、完整反馈、交互与组合能力，让自治单元区别于一次调用。|MAAU Minimal Autonomous Agent Unit
八项判别与三单核查|小范围试点要能独立核算、分工、留存资产、隔离、学习并停止。|发票 合同 验收单 MAAU
行动边界|身份、数据、工具、预算、时间、日志构成沙箱边界。通过、拒绝、异常分别处理。|Sandbox 转人工 证据
三层嵌套|MAAU 是主体，MVL 是它持续运转的规则，MVP 是它调用或改造的工具。|大统一
先验证价值|分清能不能交付与值不值得做，组织可以看成许多闭环的交织。|MVL MVP MAAU
公司成为一串回路|判断、轨迹、数据的流动方式，比静态组织图更能说明业务如何运作。|Loop
指令、智能体、组织|从一次调用到个人记忆，再到可以跨岗位复用的组织回路。|Prompt Agent Loop K
从个人到战略|个人、职能、业务单元层层反馈，必要时触发商业模式重审。|级联 CEO
让一次示范留下来|卡住、求援、示范、记录判断、再次独立运转。把隐性知识写成可检查的规则。|人机协作 ΔK
人的三个位置|在断点接入判断，在饱和处补入新条件，在方向分岔处选择目标。|接缘 注缘 择缘
客服在网络中的位置|一个 Bug 来电可能同时改变产品、增长和服务。重新看一线的连接密度。|价值拓扑 工单
技能依赖环境|技能作为过去的沉淀会折旧，人还可以创造新连接、带入新判断。|人力资本 K ρ
一个人与智能体群|课件把小团队的规模化与一人独角兽的预测放在一起，后者仍属预测。|OPC Midjourney Base44 Agent Swarms
个人杠杆的案例|以 Mithril Medicine 的课件案例讨论一个人如何保留关键判断，组织多条工作流。|OPC Claude
会重组的组织|组织图从固定层级向动态单元移动，可沿经营目标拆成并行任务。|神经网络
管弦乐团|人的工作包括拆解高层意图、安排并行协作、控制风险与质量。|AI 指挥家
个人的主权闭环|禀赋和品味进入执行，作品接受市场反馈，经验回到下一轮。|一人企业 OPC
人把守最后的判断|在生成、监控与训练的循环里，高阶判断决定哪些结果值得接纳。|Human Gate 合成数据
能所反转|当系统在卡点请求人的判断，专家的作用随所处位置改变。|MTS 编排
Harness 经济学|课件强调编排工具、上下文、记忆和验证环境的价值。|炼丹 织布 系统层
发散与收敛|候选方案可以很多，选择方向需要专业判断与品味。|收敛者红利
认知主权|保留人类初稿与否决权，明确什么值得相信。|无AI时间 Human Judgment
主权智能的引子|课件以演讲画面引入技术栈的控制权。|Towards Sovereign Intelligence
开放权重|讨论自有数据、后训练、Harness 和持续学习如何共同发挥作用。|Sonya Huang Sequoia
公共条件与自有条件|比较智能形态、数据边界和运行成本。场景不同，选择也会不同。|主权 AI 公有 私有
教师与学生模型|用蒸馏示意常驻模型与按需调用的大模型如何分工。|蒸馏 混合架构
本地权重自托管|自托管可能改变付费方式，硬件、电力与维护仍须计入成本。|AMD AI BOX
主权智能的四项要求|检查算力控制、响应延迟、持续运行成本及数据边界。|呼吸成本 数据主权
常驻与会诊|高频窄任务与开放难题分流。7B–13B 是课件示例，实际适配要测试。|垂直小模型 公有大模型
主权智能的四组场景|从个人家庭、企业业务、边缘设备到基础设施，列出十二个例子。|NHI 雷达图
个人与家庭|私人生活管家、多模态设备中枢、个人研究助理与知识库。|私有化
企业内网|部门业务班组、法务与风控、研发辅助、生产供应链。|本地客服
产业与边缘|工业设备、车载座舱、医疗终端，都涉及离线可用性与责任边界。|断网自治
基础设施与数字孪生|用独立机器身份和资产映射区分智能体与个人账户。|NHI 非人类身份 物联网
混合智能架构|垂直小模型常驻，困难问题按需会诊，敏感信息受边界约束。|7B 13B 公有大模型
递归资本动力学|第三部分追问 AI 原生企业如何估值。|商业物理学
三种度量误区|任务吞吐、资产存量、资源投入分别遗漏了反馈、派生和转化效率。|PS PE DCF
递归资本方程|可复用资产的净变化等于生成项减去耗散项。可到第六章修改参数。|dM/dt λ ρ C α H β M γ μ gamma mu
两条商业路径|课件用智谱与 MiniMax 对比政企项目、模型服务和消费产品的结构。|MaaS Talkie 海螺
从想象到验证|课件对市场变化作出解释。图中的价格和未来事件并非本书实时行情。|智谱 MiniMax 2026
智谱 · 内生耗散|考察定制资产能否迁移、接口能否复用，跟踪从项目向平台迁移的证据。|智谱 GLM API
MiniMax · 外生耗散|课件对比消费端传播速度、海外依赖与平台环境变化。|Talkie 尾部风险
对照观察表|观察续约、收入结构、再融资、增长和政策变化，分开记录证据与推测。|智谱 MiniMax NRR ARR
三种财务盲区|财务快照可能漏掉验证时点、乘法关系和未单列的经验资产。|人力密集 回灌
任务执行与资产回灌|同样产生输出，只有一条路径把可复用部分送回下一次输入。|Agent MAAU
MAAU 的五个要素|智能内核、资源、自迭代闭环、递归资本池与耗散。|H C γ M μ
交付物与递归资本|投研报告完成了这一单，尽调流程、分析方法和可测试的决策规则能支持下一单。|投决 上会 投资
递归指数的三个区间|依次观察无内生派生、次线性积累，以及可能跨过门槛的超线性派生。|gamma γ M* 强递归 普通MAAU
八季度仿真|课件对比存量和净增长率两种曲线。完整参数未给出。|工具型 服务即软件 自营机构
三种商业形态|对照工具、服务即软件、自营机构的回流权与风险。课件标注为 YC 39 家样本。|Y Combinator Fenrock DiligenceSquared Panta
什么会打断回路|组织摩擦、耗散失控、低效投入都可能让实验室的表现无法延续。|α β μ 算力
耗散的三类冲击|模型变化、市场漂移与核心人员流失都能让规则失效。25% 是课件警戒值。|μ 0.25 gamma
先投哪一项|课件建议先打通回流，再减摩擦、提高能力，最后扩充算力与数据。|战略仿真 优先级
90 天试点|确定基线、运行隔离试验、根据日志校准。大修率与资本耗散率是不同量。|MAAU 路线图 25% 30 60 90
管理者的三项检查|是否形成可复用资产，是否隔离试错，是否持续管理耗散。|C-Suite 三大铁律
把初创企业视作一个单元|从零到一阶段，首次付费、闭环打通等事件可能比均匀时间更有解释力。|MAAU 0→1 脉冲
快照与脉冲|财务时点之间，正向验证、探索停顿和失败都可能发生。|估值 积分
从连续复利到事件积分|把恒定增长率替换为随时间变化的 EI，累积后再取指数。|Vseed EI(s)
缘起估值方程|初始锚点乘以累计事件贡献的指数。EI 在这里表示事件对增长的贡献。|Event Index 指数积分 Vseed
事件的正、零、负|验证通过、缺少新证据和原假设被推翻，分别对应正值、零值与负值。|EI(s) 减损
六个月的创业案例|从需求访谈、种子用户到首单、复购、获客与口碑。起点设为 500 万元。|SaaS 500万
六次事件的数值表|课件给定六个增量，合计 1.75。用未舍入的指数计算，结果约 2,877 万元。|EI 2877 SaaS 表格
一步步复算|第三个月约 911 万元，后三次验证把累计贡献推至 1.75。|积分 2877 911
乘法链|付费证明需求存在，复购追问持续性，获客与口碑检验可扩张性。|复利链
敏感性分析|对比第三个月后停止验证与继续验证的两条路径。|3.2倍 EI 911 2877
估值的观察对象|把资产、现金流的传统视角与网络位置、反馈速度和递归深度并读。|网络本体 DCF
运行与估值的双环|运行产生知识、信任和金融条件。验证影响资源获取，资源再投入运行。|K T F M dM/dt EI 大统一
FDE 共创工作坊|诊断、定义单元、验证闭环、连接系统、影子并行、迭代扩展。|北大汇丰 未来实验室 六阶段 2–6月
互动讨论|原课件的测评入口。交互读本另设基于本课的离线辨析题。|随堂测试
尾声|课程结束。回到一件能在下一轮接受检验的小事。|未来超过你想象`,fl=[2,17,30,46,58,88,108,120,123],Pn=ul.split(`
`).map((r,t)=>{let[e,n,i=""]=r.split("|");return{id:t+1,c:fl.findIndex(s=>s>t),title:e,note:n,kw:i}});if(Pn.length!==123)throw Error("Check page index: "+Pn.length);var _s="YQ-leaf-1";var $t="v id parent when from to kind".split(" "),ms="name bet first since proof doubt".split(" "),sp={rack:[...$t,"tests"],call:[...$t,"mask"],shift:[...$t,"mask"],lab:[...$t,"guess","k","policy"],pair:[...$t,...ms,"aim","count","oldTime","newTime","oldFails","newFails"],story:[...$t,...ms,"event"]};var dl=[["结果里有谁的贡献",64,42,"把一个重复来电转给能改产品的人，会发生什么？"],["经验能否复用",22,98,"把上次的错误编成用例，下次会更省时吗？"],["人的判断值多少",74,43,"一位专家多审一轮，能减少返工吗？"],["旧规则还有效吗",62,105,"上月教给同事的判断，在这次改版后还成立吗？"],["运行与估值",98,115,"内部流程提速以后，客户出现了新的付费行为吗？"]],rp=dl.map(([r,t,e,n])=>({label:r,from:t,to:e,question:n}));var fp=[1,16].map((r,t)=>({v:_s,id:["b03c981d017fa3f41849123a","1868dd695318e43103996a31"][t],parent:"",when:"2026-12-16",from:22,to:98,kind:"lab",guess:0,k:r,policy:3})),In=new Map;function gs(r=Zt.build){if(!Number.isInteger(r)||r<0||r>16)throw Error("写入工时超出本次推演范围。");if(In.has(r))return In.get(r);let t=Array.from({length:18},(e,n)=>{let i=Oe(n+1,r),[s,o,a]=[1,3,4].map(l=>{let{minutes:c,learned:h,reused:u,escaped:p,manual:d}=i[l];return{minutes:c,learned:h,reused:u,escaped:p,manual:d}});return{k:n+1,only:s,now:o,again:a}});return In.set(r,t),t}var xs=["只人审","首次就写","再来才写","两种写法等时"],Ln=(r,t,e)=>Number.isInteger(r)&&r>=t&&r<=e;function pl(r,t,e=0){if(!Ln(e,0,24)||!Ln(t,0,16)||!Ln(r,1,18))throw RangeError("选取的条件超出了本表。");let{only:n,now:i,again:s}=gs(t)[r-1],o=Math.min(i.minutes,s.minutes),a=o-n.minutes,l=a>e?0:i.minutes===s.minutes?3:i.minutes<s.minutes?1:2;return{k:r,cost:t,allow:e,pick:l,best:o,extra:a,minutes:[n.minutes,i.minutes,s.minutes],returns:[n.escaped,i.escaped,s.escaped]}}function ml(r=0){let t=[0,0,0,0],e=[];for(let n=16;n>=0;n--)for(let i=1;i<=18;i++){let s=pl(i,n,r);t[s.pick]++,e.push(s)}return{cells:e,totals:t}}var ys=(r=0)=>{let{cells:t,totals:e}=ml(r),n=27,i=32,s=p=>36+(p-1)*i,o=p=>20+(16-p)*n,a=["#816b38","#b73c1c","#124f4c","#124f4c"],l=p=>p?p===1?'<circle r="8"/><circle r="3" fill="#fcf9ec" stroke-width="0"/>':p===2?'<path d="M0 -9L9 0L0 9L-9 0Z"/>':'<path d="M0 -10L10 0L0 10L-10 0Z" fill="none" stroke-width="2.2"/><circle r="4.6" stroke="#b73c1c" fill="#b73c1c"/>':'<path d="M-6 -6H6V6H-6Z M-3 0H3" fill="none" stroke-width="1.7" />',c=Array.from({length:18},(p,d)=>`<path d="M${s(d+1)} 5V465" stroke-width=".8" stroke="#ad9d70" opacity=".24"/><text x="${s(d+1)}" y="485">${d+1}</text>`).join(""),h=Array.from({length:17},(p,d)=>`<path d="M21 ${o(d)}H594" stroke-width=".6" stroke="#687e74" opacity=".22" stroke-dasharray="2 3"/><text x="5" y="${o(d)+5}">${d}</text>`).join(""),u=t.map(({k:p,cost:d,pick:m})=>`<g transform="translate(${s(p)},${o(d)})" stroke="${a[m]}" fill="${a[m]}">${l(m)}</g>`).join("");return{ink:`<g fill="#43514a" font-family="Plex,monospace" font-size="14.6" text-anchor="middle">${c}${h}</g><g class="pattern">${u}</g>`,totals:e}};var ti=0,ei=1,ni=2,ii=3,si=4,ri=5,oi=6,ai=7;var ci=300;var Gn=1e3,xe=1001,Wn=1002;var Is=1006;var Ls=1008;var Ds=1009;var Us=1023;var ve=2300,qe=2301,We=2302,Xn=2400,qn=2401,Qn=2402;var li="",pt="srgb",Yn="srgb-linear",Zn="linear",Xe="srgb";var ye=2e3,$n=2001;var be=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _p=Math.PI/180,_l=180/Math.PI;function hi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[n&255]+at[n>>8&255]+at[n>>16&255]+at[n>>24&255]).toLowerCase()}function J(r,t,e){return Math.max(t,Math.min(e,r))}function gl(r,t){return(r%t+t)%t}function Dn(r,t,e){return(1-e)*r+e*t}var mt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=J(this.x,t.x,e.x),this.y=J(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=J(this.x,t,e),this.y=J(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(J(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=s[o+0],d=s[o+1],m=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==p||c!==d||h!==m){let b=1-a,v=l*p+c*d+h*m+u*g,T=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){let M=Math.sqrt(w),P=Math.atan2(M,v*T);b=Math.sin(b*P)/M,a=Math.sin(a*P)/M}let I=a*T;if(l=l*b+p*I,c=c*b+d*I,h=h*b+m*I,u=u*b+g*I,b===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],p=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*p,t[e+1]=l*m+h*p+c*u-a*d,t[e+2]=c*m+h*d+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),p=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(J(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=J(this.x,t.x,e.x),this.y=J(this.y,t.y,e.y),this.z=J(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=J(this.x,t,e),this.y=J(this.y,t,e),this.z=J(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Un.copy(this).projectOnVector(t),this.sub(Un)}reflect(t){return this.sub(Un.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(J(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Un=new G,vs=new Ct,W=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],g=i[0],b=i[3],v=i[6],T=i[1],w=i[4],I=i[7],M=i[2],P=i[5],x=i[8];return s[0]=o*g+a*T+l*M,s[3]=o*b+a*w+l*P,s[6]=o*v+a*I+l*x,s[1]=c*g+h*T+u*M,s[4]=c*b+h*w+u*P,s[7]=c*v+h*I+u*x,s[2]=p*g+d*T+m*M,s[5]=p*b+d*w+m*P,s[8]=p*v+d*I+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*s,d=c*s-o*l,m=e*u+n*p+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=p*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fn.makeScale(t,e)),this}rotate(t){return this.premultiply(Fn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fn=new W;function Kn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var bs={};function Jn(r){r in bs||(bs[r]=!0,console.warn(r))}var Ms=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ss=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xl(){let r={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Xe&&(i.r=wt(i.r),i.g=wt(i.g),i.b=wt(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(i.r=ee(i.r),i.g=ee(i.g),i.b=ee(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?Zn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Jn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Jn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Yn]:{primaries:t,whitePoint:n,transfer:Zn,toXYZ:Ms,fromXYZ:Ss,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Ms,fromXYZ:Ss,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),r}var dt=xl();function wt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ee(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Kt,Qe=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kt===void 0&&(Kt=Kn("canvas")),Kt.width=t.width,Kt.height=t.height;let i=Kt.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Kt}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=wt(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wt(e[n]/255)*255):e[n]=wt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yl=0,Ye=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yl++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Nn(i[o].image)):s.push(Nn(i[o]))}else s=Nn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Nn(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qe.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vl=0,On=new G,ne=class r extends be{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=xe,i=xe,s=Is,o=Ls,a=Us,l=Ds,c=r.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=hi(),this.name="",this.source=new Ye(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(On).x}get height(){return this.source.getSize(On).y}get depth(){return this.source.getSize(On).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ci)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case xe:t.x=t.x<0?0:1;break;case Wn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case xe:t.y=t.y<0?0:1;break;case Wn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ne.DEFAULT_IMAGE=null;ne.DEFAULT_MAPPING=ci;ne.DEFAULT_ANISOTROPY=1;var _t=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,p,d,m,g,b){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,p,d,m,g,b)}set(t,e,n,i,s,o,a,l,c,h,u,p,d,m,g,b){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=p,v[3]=d,v[7]=m,v[11]=g,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Jt.setFromMatrixColumn(t,0).length(),s=1/Jt.setFromMatrixColumn(t,1).length(),o=1/Jt.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,m=c*h,g=c*u;e[0]=p+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,m=c*h,g=c*u;e[0]=p-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=p*c+g,e[1]=l*u,e[5]=g*c+p,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-p*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=p-g*u}else if(t.order==="XZY"){let p=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bl,t,Ml)}lookAt(t,e,n){let i=this.elements;return ut.subVectors(t,e),ut.lengthSq()===0&&(ut.z=1),ut.normalize(),Ut.crossVectors(n,ut),Ut.lengthSq()===0&&(Math.abs(n.z)===1?ut.x+=1e-4:ut.z+=1e-4,ut.normalize(),Ut.crossVectors(n,ut)),Ut.normalize(),ke.crossVectors(ut,Ut),i[0]=Ut.x,i[4]=ke.x,i[8]=ut.x,i[1]=Ut.y,i[5]=ke.y,i[9]=ut.y,i[2]=Ut.z,i[6]=ke.z,i[10]=ut.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],g=n[6],b=n[10],v=n[14],T=n[3],w=n[7],I=n[11],M=n[15],P=i[0],x=i[4],D=i[8],F=i[12],S=i[1],C=i[5],k=i[9],N=i[13],O=i[2],y=i[6],E=i[10],B=i[14],H=i[3],z=i[7],Y=i[11],V=i[15];return s[0]=o*P+a*S+l*O+c*H,s[4]=o*x+a*C+l*y+c*z,s[8]=o*D+a*k+l*E+c*Y,s[12]=o*F+a*N+l*B+c*V,s[1]=h*P+u*S+p*O+d*H,s[5]=h*x+u*C+p*y+d*z,s[9]=h*D+u*k+p*E+d*Y,s[13]=h*F+u*N+p*B+d*V,s[2]=m*P+g*S+b*O+v*H,s[6]=m*x+g*C+b*y+v*z,s[10]=m*D+g*k+b*E+v*Y,s[14]=m*F+g*N+b*B+v*V,s[3]=T*P+w*S+I*O+M*H,s[7]=T*x+w*C+I*y+M*z,s[11]=T*D+w*k+I*E+M*Y,s[15]=T*F+w*N+I*B+M*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],m=t[3],g=t[7],b=t[11],v=t[15];return m*(+s*l*u-i*c*u-s*a*p+n*c*p+i*a*d-n*l*d)+g*(+e*l*d-e*c*p+s*o*p-i*o*d+i*c*h-s*l*h)+b*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+v*(-i*a*h-e*l*u+e*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],m=t[12],g=t[13],b=t[14],v=t[15],T=u*b*c-g*p*c+g*l*d-a*b*d-u*l*v+a*p*v,w=m*p*c-h*b*c-m*l*d+o*b*d+h*l*v-o*p*v,I=h*g*c-m*u*c+m*a*d-o*g*d-h*a*v+o*u*v,M=m*u*l-h*g*l-m*a*p+o*g*p+h*a*b-o*u*b,P=e*T+n*w+i*I+s*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/P;return t[0]=T*x,t[1]=(g*p*s-u*b*s-g*i*d+n*b*d+u*i*v-n*p*v)*x,t[2]=(a*b*s-g*l*s+g*i*c-n*b*c-a*i*v+n*l*v)*x,t[3]=(u*l*s-a*p*s-u*i*c+n*p*c+a*i*d-n*l*d)*x,t[4]=w*x,t[5]=(h*b*s-m*p*s+m*i*d-e*b*d-h*i*v+e*p*v)*x,t[6]=(m*l*s-o*b*s-m*i*c+e*b*c+o*i*v-e*l*v)*x,t[7]=(o*p*s-h*l*s+h*i*c-e*p*c-o*i*d+e*l*d)*x,t[8]=I*x,t[9]=(m*u*s-h*g*s-m*n*d+e*g*d+h*n*v-e*u*v)*x,t[10]=(o*g*s-m*a*s+m*n*c-e*g*c-o*n*v+e*a*v)*x,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*x,t[12]=M*x,t[13]=(h*g*i-m*u*i+m*n*p-e*g*p-h*n*b+e*u*b)*x,t[14]=(m*a*i-o*g*i-m*n*l+e*g*l+o*n*b-e*a*b)*x,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*p+e*a*p)*x,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,p=s*c,d=s*h,m=s*u,g=o*h,b=o*u,v=a*u,T=l*c,w=l*h,I=l*u,M=n.x,P=n.y,x=n.z;return i[0]=(1-(g+v))*M,i[1]=(d+I)*M,i[2]=(m-w)*M,i[3]=0,i[4]=(d-I)*P,i[5]=(1-(p+v))*P,i[6]=(b+T)*P,i[7]=0,i[8]=(m+w)*x,i[9]=(b-T)*x,i[10]=(1-(p+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Jt.set(i[0],i[1],i[2]).length(),o=Jt.set(i[4],i[5],i[6]).length(),a=Jt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],xt.copy(this);let c=1/s,h=1/o,u=1/a;return xt.elements[0]*=c,xt.elements[1]*=c,xt.elements[2]*=c,xt.elements[4]*=h,xt.elements[5]*=h,xt.elements[6]*=h,xt.elements[8]*=u,xt.elements[9]*=u,xt.elements[10]*=u,e.setFromRotationMatrix(xt),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ye,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),m,g;if(l)m=s/(o-s),g=o*s/(o-s);else if(a===ye)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===$n)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ye,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),m,g;if(l)m=1/(o-s),g=o/(o-s);else if(a===ye)m=-2/(o-s),g=-(o+s)/(o-s);else if(a===$n)m=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Jt=new G,xt=new _t,bl=new G(0,0,0),Ml=new G(1,1,1),Ut=new G,ke=new G,ut=new G,As=new _t,Es=new Ct,Rt=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(J(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-J(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(J(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-J(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(J(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-J(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return As.makeRotationFromQuaternion(t),this.setFromRotationMatrix(As,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Es.setFromEuler(this),this.setFromQuaternion(Es,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rt.DEFAULT_ORDER="XYZ";var Ze=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sl=0,Ts=new G,jt=new Ct,Tt=new _t,ze=new G,ge=new G,Al=new G,El=new Ct,ws=new G(1,0,0),Cs=new G(0,1,0),Rs=new G(0,0,1),Ps={type:"added"},Tl={type:"removed"},te={type:"childadded",child:null},Bn={type:"childremoved",child:null},ie=class r extends be{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new G,e=new Rt,n=new Ct,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new W}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ze,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jt.setFromAxisAngle(t,e),this.quaternion.multiply(jt),this}rotateOnWorldAxis(t,e){return jt.setFromAxisAngle(t,e),this.quaternion.premultiply(jt),this}rotateX(t){return this.rotateOnAxis(ws,t)}rotateY(t){return this.rotateOnAxis(Cs,t)}rotateZ(t){return this.rotateOnAxis(Rs,t)}translateOnAxis(t,e){return Ts.copy(t).applyQuaternion(this.quaternion),this.position.add(Ts.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ws,t)}translateY(t){return this.translateOnAxis(Cs,t)}translateZ(t){return this.translateOnAxis(Rs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ze.copy(t):ze.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ge.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tt.lookAt(ge,ze,this.up):Tt.lookAt(ze,ge,this.up),this.quaternion.setFromRotationMatrix(Tt),i&&(Tt.extractRotation(i.matrixWorld),jt.setFromRotationMatrix(Tt),this.quaternion.premultiply(jt.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ps),te.child=t,this.dispatchEvent(te),te.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tl),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ps),te.child=t,this.dispatchEvent(te),te.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ge,t,Al),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ge,El,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ie.DEFAULT_UP=new G(0,1,0);ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ft={h:0,s:0,l:0},He={h:0,s:0,l:0};function kn(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,dt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=dt.workingColorSpace){return this.r=t,this.g=e,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=dt.workingColorSpace){if(t=gl(t,1),e=J(e,0,1),n=J(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=kn(o,s,t+1/3),this.g=kn(o,s,t),this.b=kn(o,s,t-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(t,e=pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pt){let n=Fs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wt(t.r),this.g=wt(t.g),this.b=wt(t.b),this}copyLinearToSRGB(t){return this.r=ee(t.r),this.g=ee(t.g),this.b=ee(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pt){return dt.workingToColorSpace(ct.copy(this),t),Math.round(J(ct.r*255,0,255))*65536+Math.round(J(ct.g*255,0,255))*256+Math.round(J(ct.b*255,0,255))}getHexString(t=pt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=dt.workingColorSpace){dt.workingToColorSpace(ct.copy(this),e);let n=ct.r,i=ct.g,s=ct.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=dt.workingColorSpace){return dt.workingToColorSpace(ct.copy(this),e),t.r=ct.r,t.g=ct.g,t.b=ct.b,t}getStyle(t=pt){dt.workingToColorSpace(ct.copy(this),t);let e=ct.r,n=ct.g,i=ct.b;return t!==pt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ft),this.setHSL(Ft.h+t,Ft.s+e,Ft.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ft),t.getHSL(He);let n=Dn(Ft.h,He.h,e),i=Dn(Ft.s,He.s,e),s=Dn(Ft.l,He.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ct=new it;it.NAMES=Fs;function Ns(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function lt(r){let t={};for(let e=0;e<r.length;e++){let n=Ns(r[e]);for(let i in n)t[i]=n[i]}return t}var $e=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],p=n[i+1]-h,d=(o-h)/p;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new mt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],s=[],o=[],a=new G,l=new _t;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(J(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(J(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ui(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,i(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Ve=new G,zn=new ui,Hn=new ui,Vn=new ui,Me=class extends $e{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ve.subVectors(i[0],i[1]).add(i[0]),c=Ve);let u=i[a%s],p=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ve.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ve),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(p),d),b=Math.pow(p.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),b<1e-4&&(b=g),zn.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,g,b),Hn.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,g,b),Vn.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,g,b)}else this.curveType==="catmullrom"&&(zn.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Hn.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Vn.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(zn.calc(l),Hn.calc(l),Vn.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ge(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function wl(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ke=class extends Xt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xn,endingEnd:Xn}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qn:s=t,a=2*e-n;break;case Qn:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qn:o=t,l=2*n-e;break;case Qn:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),g=m*m,b=g*m,v=-p*b+2*p*g-p*m,T=(1+p)*b+(-1.5-2*p)*g+(-.5+p)*m+1,w=(-1-d)*b+(1.5+d)*g+.5*m,I=d*b-d*g;for(let M=0;M!==a;++M)s[M]=v*o[h+M]+T*o[c+M]+w*o[l+M]+I*o[u+M];return s}},Je=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*h;return s}},je=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ft=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ge(e,this.TimeBufferType),this.values=Ge(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ge(t.times,Array),values:Ge(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new je(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Je(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ke(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ve:e=this.InterpolantFactoryMethodDiscrete;break;case qe:e=this.InterpolantFactoryMethodLinear;break;case We:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ve;case this.InterpolantFactoryMethodLinear:return qe;case this.InterpolantFactoryMethodSmooth:return We}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&wl(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===We,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[p+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ft.prototype.ValueTypeName="";ft.prototype.TimeBufferType=Float32Array;ft.prototype.ValueBufferType=Float32Array;ft.prototype.DefaultInterpolation=qe;var Nt=class extends ft{constructor(t,e,n){super(t,e,n)}};Nt.prototype.ValueTypeName="bool";Nt.prototype.ValueBufferType=Array;Nt.prototype.DefaultInterpolation=ve;Nt.prototype.InterpolantFactoryMethodLinear=void 0;Nt.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends ft{constructor(t,e,n,i){super(t,e,n,i)}};tn.prototype.ValueTypeName="color";var en=class extends ft{constructor(t,e,n,i){super(t,e,n,i)}};en.prototype.ValueTypeName="number";var nn=class extends Xt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ct.slerpFlat(s,0,o,c-a,o,c,l);return s}},Se=class extends ft{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new nn(this.times,this.values,this.getValueSize(),t)}};Se.prototype.ValueTypeName="quaternion";Se.prototype.InterpolantFactoryMethodSmooth=void 0;var Ot=class extends ft{constructor(t,e,n){super(t,e,n)}};Ot.prototype.ValueTypeName="string";Ot.prototype.ValueBufferType=Array;Ot.prototype.DefaultInterpolation=ve;Ot.prototype.InterpolantFactoryMethodLinear=void 0;Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var sn=class extends ft{constructor(t,e,n,i){super(t,e,n,i)}};sn.prototype.ValueTypeName="vector";var rn=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Os=new rn,on=class{constructor(t){this.manager=t!==void 0?t:Os,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi="\\[\\]\\.:\\/",Cl=new RegExp("["+fi+"]","g"),di="[^"+fi+"]",Rl="[^"+fi.replace("\\.","")+"]",Pl=/((?:WC+[\/:])*)/.source.replace("WC",di),Il=/(WCOD+)?/.source.replace("WCOD",Rl),Ll=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",di),Dl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",di),Ul=new RegExp("^"+Pl+Il+Ll+Dl+"$"),Fl=["material","materials","bones","map"],jn=class{constructor(t,e,n){let i=n||et.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},et=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cl,"")}static parseTrackName(t){let e=Ul.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Fl.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=jn;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Nl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ol=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vl=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wl=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ql=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ql=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yl=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zl=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$l=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kl=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,th=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ah=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ch=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fh="gl_FragColor = linearToOutputTexel( gl_FragColor );",dh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ph=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_h=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Th=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ch=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ph=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ih=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Oh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$h=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,su=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ru=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,uu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,du=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_u=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Su=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Au=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ru=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Uu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$u=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ku=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ju=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ju=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ef=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,of=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,af=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ff=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q={alphahash_fragment:Nl,alphahash_pars_fragment:Ol,alphamap_fragment:Bl,alphamap_pars_fragment:kl,alphatest_fragment:zl,alphatest_pars_fragment:Hl,aomap_fragment:Vl,aomap_pars_fragment:Gl,batching_pars_vertex:Wl,batching_vertex:Xl,begin_vertex:ql,beginnormal_vertex:Ql,bsdfs:Yl,iridescence_fragment:Zl,bumpmap_pars_fragment:$l,clipping_planes_fragment:Kl,clipping_planes_pars_fragment:Jl,clipping_planes_pars_vertex:jl,clipping_planes_vertex:th,color_fragment:eh,color_pars_fragment:nh,color_pars_vertex:ih,color_vertex:sh,common:rh,cube_uv_reflection_fragment:oh,defaultnormal_vertex:ah,displacementmap_pars_vertex:ch,displacementmap_vertex:lh,emissivemap_fragment:hh,emissivemap_pars_fragment:uh,colorspace_fragment:fh,colorspace_pars_fragment:dh,envmap_fragment:ph,envmap_common_pars_fragment:mh,envmap_pars_fragment:_h,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Ch,envmap_vertex:xh,fog_vertex:yh,fog_pars_vertex:vh,fog_fragment:bh,fog_pars_fragment:Mh,gradientmap_pars_fragment:Sh,lightmap_pars_fragment:Ah,lights_lambert_fragment:Eh,lights_lambert_pars_fragment:Th,lights_pars_begin:wh,lights_toon_fragment:Rh,lights_toon_pars_fragment:Ph,lights_phong_fragment:Ih,lights_phong_pars_fragment:Lh,lights_physical_fragment:Dh,lights_physical_pars_fragment:Uh,lights_fragment_begin:Fh,lights_fragment_maps:Nh,lights_fragment_end:Oh,logdepthbuf_fragment:Bh,logdepthbuf_pars_fragment:kh,logdepthbuf_pars_vertex:zh,logdepthbuf_vertex:Hh,map_fragment:Vh,map_pars_fragment:Gh,map_particle_fragment:Wh,map_particle_pars_fragment:Xh,metalnessmap_fragment:qh,metalnessmap_pars_fragment:Qh,morphinstance_vertex:Yh,morphcolor_vertex:Zh,morphnormal_vertex:$h,morphtarget_pars_vertex:Kh,morphtarget_vertex:Jh,normal_fragment_begin:jh,normal_fragment_maps:tu,normal_pars_fragment:eu,normal_pars_vertex:nu,normal_vertex:iu,normalmap_pars_fragment:su,clearcoat_normal_fragment_begin:ru,clearcoat_normal_fragment_maps:ou,clearcoat_pars_fragment:au,iridescence_pars_fragment:cu,opaque_fragment:lu,packing:hu,premultiplied_alpha_fragment:uu,project_vertex:fu,dithering_fragment:du,dithering_pars_fragment:pu,roughnessmap_fragment:mu,roughnessmap_pars_fragment:_u,shadowmap_pars_fragment:gu,shadowmap_pars_vertex:xu,shadowmap_vertex:yu,shadowmask_pars_fragment:vu,skinbase_vertex:bu,skinning_pars_vertex:Mu,skinning_vertex:Su,skinnormal_vertex:Au,specularmap_fragment:Eu,specularmap_pars_fragment:Tu,tonemapping_fragment:wu,tonemapping_pars_fragment:Cu,transmission_fragment:Ru,transmission_pars_fragment:Pu,uv_pars_fragment:Iu,uv_pars_vertex:Lu,uv_vertex:Du,worldpos_vertex:Uu,background_vert:Fu,background_frag:Nu,backgroundCube_vert:Ou,backgroundCube_frag:Bu,cube_vert:ku,cube_frag:zu,depth_vert:Hu,depth_frag:Vu,distanceRGBA_vert:Gu,distanceRGBA_frag:Wu,equirect_vert:Xu,equirect_frag:qu,linedashed_vert:Qu,linedashed_frag:Yu,meshbasic_vert:Zu,meshbasic_frag:$u,meshlambert_vert:Ku,meshlambert_frag:Ju,meshmatcap_vert:ju,meshmatcap_frag:tf,meshnormal_vert:ef,meshnormal_frag:nf,meshphong_vert:sf,meshphong_frag:rf,meshphysical_vert:of,meshphysical_frag:af,meshtoon_vert:cf,meshtoon_frag:lf,points_vert:hf,points_frag:uf,shadow_vert:ff,shadow_frag:df,sprite_vert:pf,sprite_frag:mf},L={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Bs={basic:{uniforms:lt([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:lt([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new it(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:lt([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:lt([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:lt([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new it(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:lt([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:lt([L.points,L.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:lt([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:lt([L.common,L.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:lt([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:lt([L.sprite,L.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:lt([L.common,L.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:lt([L.lights,L.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Bs.physical={uniforms:lt([Bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var qt=(1+Math.sqrt(5))/2,se=1/qt,ey=[new G(-qt,se,0),new G(qt,se,0),new G(-se,0,qt),new G(se,0,qt),new G(0,qt,-se),new G(0,qt,se),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];var ny=new Float32Array(16),iy=new Float32Array(9),sy=new Float32Array(4);var ry={[ti]:ei,[ni]:oi,[si]:ai,[ii]:ri,[ei]:ti,[oi]:ni,[ai]:si,[ri]:ii};var{PI:_f,sin:gt,cos:Bt}=Math,ks=2*_f,gf={shape:0,w:1.02,h:.65,a:0,b:.22,c:.22,twist:1,bend:.46,phase:0,split:0};function zs(r={}){let{shape:t,w:e,h:n,a:i,b:s,c:o,twist:a,bend:l,phase:c,split:h}={...gf,...r},u=new Rt(i,s,o,"ZYX"),p=(M,P,x)=>new G(M,P,x);function d(M){let P=Bt(M),x=gt(M);return t===1?p(2.62*P,1.45*x,1.18*gt(2*M)):t===2?p(2.58*P+.57*gt(2*M),1.42*x+.75*Bt(2*M),1.45*gt(2*M)):t===3?p(2.36*P+.62*Bt(2*M),1.98*x-.78*gt(2*M),1.05*gt(3*M)):t===4?p(2.83*P,1.58*x-.72*Bt(2*M),1.6*gt(2*M)):p(2.99*P,1.12*gt(2*M),1.65*x)}let m=[0],g=0,b=d(0),v=2450;for(let M=1;M<=v;M++){let P=d(ks*M/v);g+=P.distanceTo(b),m.push(g),b=P}let T=M=>{let P=(M+2)%1*g,x=0,D=v;for(;D-x>1;){let F=x+D>>1;m[F]>P?D=F:x=F}return ks*(x+(P-m[x])/(m[D]-m[x]))/v};function w(M){let P=T(M),x=d(P),D=d(P+2e-4).sub(d(P-2e-4)).normalize(),F=D.clone().cross(p(0,0,1)).normalize(),S=F.clone().cross(D),C=a*P+l*gt(2*P)+c,k=F.clone().multiplyScalar(Bt(C)).addScaledVector(S,gt(C)).applyEuler(u),N=S.clone().multiplyScalar(Bt(C)).addScaledVector(F,-gt(C)).applyEuler(u);return{pos:x.applyEuler(u),tan:D.applyEuler(u),right:k,up:N,t:P,w:e*(1+.047*Bt(2*P)),h:n,z:0}}function I(M,P=123){let x=w((M+h)/P),{pos:D,right:F,up:S,tan:C,t:k}=x;function N(O,y,E=0){let B=O*x.w,H=y*x.h;return D.clone().addScaledVector(F,B).addScaledVector(S,H).addScaledVector(C,E+(.06*gt(k*3+.5)+.018)*O*y+.058*Bt(k*2-.8)*O*O)}return{...x,at:N}}return{section:w,leaf:I,len:g}}var xf={col:12,row:21,gap:4,width:144,height:81},yf={w:.774,h:.436,b:-.082,c:.453,a:.142,twist:1,phase:.48,bend:.721,split:30.4},vf=zs(yf),cn=124,re=r=>vf.leaf(r,cn),pi=[1,3,18,31,47,59,89,109,121,124],{sin:Ae,cos:Vs,PI:mi}=Math,St=(r,t,e)=>new G(r,t,e),bf=[[-1.011,-.61,.0126,4],[-1.028,-.54,.0051,3]];function Mf(r,t=10,e=6){let{col:n,row:i,gap:s,width:o,height:a}=xf;for(let l=0;l<cn;l++){let{at:c}=re(l),h=l===123?2:l<58?1:0,u=l===123?.023:pi.includes(l+1)?.017:.0116,p=l===123||l<58||pi.includes(l+1)?3:5;for(let d=0;d<2;d++){let m=l*2+d,g=m%n,b=Math.floor(m/n),v=r.length();for(let T=0;T<=e;T++)for(let w=0;w<=t;w++){let I=w/t,M=T/e,P=I*2-1,x=M*2-1,D=(d-.5)*u,F=c(P,x,D),S=c(P+.002,x).sub(c(P-.002,x)).cross(c(P,x+.002).sub(c(P,x-.002))).normalize().multiplyScalar(d?-1:1);if(r.vertex(F,S,I,M,(g+(s+I*(o-2*s))/o)/n,1-(b+(s+M*(a-2*s))/a)/i,h,l),w&&T){let C=v+T*(t+1)+w;r.quad(C-t-2,C-t-1,C,C-1,h,d)}}}for(let d=0;d<4;d++){let m=d%2?e:t;for(let g=0;g<=m;g++){let b=2*g/m-1,v=(I,M)=>d===0?c(I,-1,M):d===1?c(1,I,M):d===2?c(-I,1,M):c(-1,-I,M),T=v(b+.001,0).sub(v(b-.001,0)).cross(v(b,-.1).sub(v(b,.1))).normalize(),w=r.length();for(let I=0;I<2;I++)r.vertex(v(b,(I-.5)*u),T,(b+1)/2,I,.5,.5,p,l);g&&r.quad(w-2,w-1,w+1,w,p)}}}}function Hs(r,t,e,n=3,i=400,s=8,o=!1){let a=2*mi,l=r.length(),c,h;for(let u=0;u<=i;u++){let p=u/i,d=t(p),m=t(o?p+1e-5:Math.min(p+1e-4,1)).sub(t(o?p-1e-5:Math.max(p-1e-4,0))).normalize();c||(h=m.clone().cross(Math.abs(m.z)>.95?St(0,1,0):St(0,0,1)).normalize());let g=m.clone().cross(h).normalize();h=g.clone().cross(m).normalize(),c=m;for(let b=0;b<s;b++){let v=h.clone().multiplyScalar(Vs(b*a/s)).addScaledVector(g,Ae(b*a/s));if(r.vertex(d.clone().addScaledVector(v,e),v,p,b/s,.5,.5,n,124),u){let T=l+u*s+b,w=l+u*s+(b+1)%s;r.quad(T-s,w-s,w,T,n)}}}}function Sf(r){for(let[t,e,n,i]of bf)Hs(r,s=>re(s*cn).at(t,e),n,i,cn*4,7,!0);for(let t of pi){let{at:e,right:n,up:i}=re(t-1),s=e(-1.017,-.61);Hs(r,o=>s.clone().addScaledVector(n,Vs(o*mi*2)*.038).addScaledVector(i,Ae(o*mi*2)*.038),.009,7,18,6,!0)}}var an=re(123),Af=[an.at(.3,0),an.at(.82,0),an.at(1.1,0),St(.705,-.66,2.73),St(1.02,-1.02,2.9),St(1.52,-1.2,2.55),St(2,-1.13,2.38),St(2.46,-1.17,2.12),St(2.78,-1.47,2.2),St(2.89,-2.08,2.37)];function Ef(r){let t=new Me(Af),e=r.length(),n=128,i=8,s=(o,a)=>{let l=o-(1-Math.abs(a))*.022*Math.pow(o,8),c=t.getPoint(l),h=t.getTangent(l),u=an.up.clone().lerp(h.clone().cross(St(0,0,1)).normalize().negate(),Math.min(l*3,1)).normalize();return u.applyAxisAngle(h,-.45*Ae(l*8)+.39*Ae(l*13.4)+.34*Ae(l*21.6)),c.addScaledVector(u,a*.105).addScaledVector(h.clone().cross(u),a*a*.005)};for(let o=0;o<=i;o++)for(let a=0;a<=n;a++){let l=a/n,c=2*o/i-1,h=e+o*(n+1)+a,u=s(Math.min(1,l+1e-4),c).sub(s(Math.max(0,l-1e-4),c)).cross(s(l,c+.001).sub(s(l,c-.001))).normalize();r.vertex(s(l,c),u,l,o/i,.5,.5,8,123),a&&o&&r.quad(h-n-2,h-n-1,h,h-1,8)}}function Gs({needTies:r=!0,rack:t=!0,withSilk:e=!0}={}){let n=[],i=[],s=[],o=[],a=[],l=[],c=[],h=[],u={length:()=>c.length,vertex(p,d,m,g,b,v,T,w){n.push(p.x,p.y,p.z),i.push(d.x,d.y,d.z),s.push(m,g,b,v),l.push(T),c.push(w)},quad(p,d,m,g,b,v=!1){let T=v?[g,m,d,p]:[p,d,m,g];h.push(T),o.push(T[0],T[1],T[2],T[0],T[2],T[3]),a.push(b)}};return t&&Mf(u),r&&Sf(u),e&&Ef(u),{xyz:n,norm:i,tex:s,idx:o,tints:a,mat:l,id:c,faces:h}}var Ws="art/8ab2784287cebd2574.webp";var Xs="art/9de501eab669fb126f.webp";var Cf=8.35,Rf=6.68;var Qs=(r,t,e)=>new W().setFromMatrix4(new _t().makeRotationFromEuler(new Rt(t,r,e,"YXZ")));var Pf=`#version 300 es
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
 gl_Position=vec4(q.x/${Cf/2},(q.y+0.2)/${Rf/2},-q.z/8.,1.);
}`,If=`#version 300 es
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
}`,_i,ln;function Lf(){if(!_i){let{xyz:r,norm:t,tex:e,idx:n,mat:i,id:s}=Gs();ln=Array.from({length:124},(h,u)=>re(u));let o=[],a=[],l=[],c=ln.map(h=>h.at(-1,0));for(let h of s)o.push(...ln[Math.min(h,123)].right.toArray()),a.push(...c[Math.min(h,123)].toArray()),l.push(...ln[Math.min(h,123)].tan.toArray());_i={attrib:[r,t,e,i,s,o,a,l].map(h=>new Float32Array(h)),indices:new Uint16Array(n)}}return _i}var qs=r=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=r});async function Ys(r){let t=r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",premultipliedAlpha:!0,depth:!0});if(!t)return null;let e=t.createProgram();for(let[w,I]of[[t.VERTEX_SHADER,Pf],[t.FRAGMENT_SHADER,If]]){let M=t.createShader(w);if(t.shaderSource(M,I),t.compileShader(M),!t.getShaderParameter(M,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(M));t.attachShader(e,M),t.deleteShader(M)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));let n=await Promise.all([qs(Ws),qs(Xs)]);if(t.isContextLost())return null;t.useProgram(e);let{attrib:i,indices:s}=Lf(),o=[],a=[],l=(w,I)=>{let M=t.createBuffer();t.bindBuffer(w,M),t.bufferData(w,I,t.STATIC_DRAW),o.push(M)};i.forEach((w,I)=>{l(t.ARRAY_BUFFER,w),t.enableVertexAttribArray(I),t.vertexAttribPointer(I,[3,3,4,1,1,3,3,3][I],t.FLOAT,!1,0,0)}),l(t.ELEMENT_ARRAY_BUFFER,s);let c=w=>t.getUniformLocation(e,w);n.forEach((w,I)=>{let M=t.createTexture();a.push(M),t.activeTexture(t.TEXTURE0+I),t.bindTexture(t.TEXTURE_2D,M),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,w);for(let P of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,P,t.CLAMP_TO_EDGE);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(c(I?"typecase":"sky"),I)}),t.clearColor(0,0,0,0),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL);let[h,u,p,d,m]=["frame","take","marks","move","glint"].map(c),g=c("fileMode"),b=c("filing[0]");function v(w,{selected:I=0,hover:M=0,t:P=0,wave:x=0,open:D=0,from:F=0,to:S=0,touch:C=0,fade:k=1,shine:N=0,bound:O=null,index:y=-1}={}){t.viewport(0,0,r.width,r.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniformMatrix3fv(h,!1,w.elements),t.uniform4f(u,I,k,x,C),t.uniform4f(p,F,S,F&&S?1:0,M),t.uniform2f(d,D,P),t.uniform3f(m,N,D,0),t.uniform2f(g,O?1:0,y),O&&t.uniform1fv(b,O),t.drawElements(t.TRIANGLES,s.length,t.UNSIGNED_SHORT,0)}function T(){for(let w of o)t.deleteBuffer(w);for(let w of a)t.deleteTexture(w);t.deleteProgram(e)}return{draw:v,drop:T}}function Df(){let r=st("#rack button"),t=R("#single-print"),e=["折线　看纸沿不同的曲线立起，哪一张还认得出双环？","分色　让深墨与素纸交替，试着把视线从一个环送往另一个。","交点　改动纸页的扭角，让两道纸脊相交时仍能看清前后。","转面　逐次挪动开口和红线，让左下角的纸边彼此分开。","定稿　两环留一线空白。书签出现在交点，给读者一处落笔的地方。"];function n(i){let s=i<8?0:i<17?1:i<26?2:i<35?3:4,o=i===35,a=o?R(".cover-photo img").src:R("img",r[i]).src;t.src=a,t.alt="第 "+(i+1)+" 张，"+e[s].split("　")[0],t.classList.toggle("unbound",!o),R("#proof-name").innerHTML=`<i>${Re(i+1)}</i><span>${e[s]}</span>`,_n("#rack button",r[i])}r.forEach((i,s)=>{i.onclick=()=>n(s),i.onkeydown=o=>{let a={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[o.key];if(a!==void 0){o.preventDefault();let l=Yt(s+a,0,35);r[l].focus(),n(l)}}}),n(35)}function Uf(){let{title:{ink:r,outline:t}}=Ue,e=r.map(({optical:[i,s,o,a],before:l,wght:c},h)=>{let u=i-l/2;return`<g stroke="#6c8179" stroke-width="2.4" fill="none" stroke-opacity=".8"><rect x="${i}" y="${s}" width="${o-i}" height="${a-s}"/><path d="M${i} -93V1000M${o} -93V1000" stroke-dasharray="12 16"/></g>
   ${h?`<path stroke="#b13823" fill="none" stroke-width="5" d="M${i-l} -99v79 M${i} -99v79 M${i-l} -61h${l}"/><text x="${u}" y="-111" font-size="79">${l}</text>`:""}
   <text x="${(i+o)/2}" y="1092" font-size="67" fill="#425956">${c}</text>`}).join(""),n=R("#ink-line");n.setAttribute("viewBox","-18 -205 5091 1345"),n.innerHTML=`<g fill="#102f32">${t}</g><g class="rulings" fill="#ac351f" text-anchor="middle" font-family="Plex,monospace">${e}</g>`,R("#overlay-grid").onclick=i=>{let s=n.classList.toggle("no-grid");i.currentTarget.setAttribute("aria-pressed",String(!s)),i.currentTarget.textContent=s?"加上标线":"隐去标线"}}async function Ff(){let r=R("#movement"),t=R("#beat"),e=R("#again");R(".pace-still").src=R(".cover-photo img").src;let n=null,i=0;try{n=await Ys(r)}catch{n=null}let s=R(".pace-art"),o=()=>{cancelAnimationFrame(i),i=0,e.innerHTML="重放一次 <i>↗</i>"};if(!n){t.disabled=!0,e.disabled=!0,e.textContent="静止稿",R("#pace-caption").textContent="当前环境显示静止稿。纸页停下时，书签正好落在交点下方。";return}s.classList.add("is-three");let a=d=>{let m=d/2250,g=1-(1-m)**3,b=Qs(-.185*(1-g),.103*(1-g),-.047*(1-g));n.draw(b,{open:Math.sin(Math.PI*m),wave:m*1.32-.16,t:Math.PI*m,shine:g*.7}),R("#clock-value").textContent=(d/1e3).toFixed(2),R("#pace-state").textContent=d===2250?"落定":d<600?"起势":d<=1500?"翻过书脊":"收势",t.value=d,gi(t),t.setAttribute("aria-valuetext",d+" 毫秒")},l=()=>{let d=R(".animation-proof");if(!d.childElementCount)for(let[m,g]of[[0,"起势"],[750,"翻过书脊"],[1500,"收势"],[2250,"落定"]]){a(m);let b=document.createElement("canvas");b.width=360,b.height=288,b.getContext("2d").drawImage(r,0,0,360,288),d.insertAdjacentHTML("beforeend",`<div><img alt="" src="${b.toDataURL("image/png")}"><span>${(m/1e3).toFixed(2)} s</span>${g}</div>`)}};a(2250);let c=null;window.addEventListener("afterprint",()=>{c!==null&&(a(c),c=null)});let h=()=>{o(),c===null&&(c=+t.value),l(),a(2250)};window.addEventListener("beforeprint",h),window.addEventListener("proofPrint",h);let u,p=d=>{u||(u=d-Number(t.value));let m=Yt(Math.round(d-u),0,2250);a(m),m<2250?i=requestAnimationFrame(p):o()};e.onclick=()=>{if(i){o();return}+t.value>=2250&&(t.value=0),u=null,e.innerHTML="停在这里　Ⅱ",i=requestAnimationFrame(p)},t.oninput=()=>{o(),a(+t.value)},r.addEventListener("webglcontextlost",()=>{s.classList.remove("is-three"),o(),t.disabled=!0,e.disabled=!0,e.textContent="静止稿"}),document.addEventListener("visibilitychange",()=>{document.hidden&&i&&o()})}function Nf(){let[r,,,t]=Oe(1),e=R("#gauge"),n=!1,i=c=>{if(c<0){R("#dial-line").textContent=n?"少退 19 单，多用 36 分钟。":"外圈 20 单，内圈 1 单。",R("#dial-tip").textContent=n?"204 分钟与 240 分钟。少返工，仍要计入复核和写用例的时间。":"先猜哪一圈更快。点击任一根针，可读这一笔的明细。";return}let[h,u]=[r.steps[c],t.steps[c]];R("#dial-line").textContent=Re(c+1)+"　·　"+h.title;let p=d=>n?d.time+" 分钟":d.miss?"退回":"通过";R("#dial-tip").textContent="外圈"+p(h)+"，内圈"+p(u)+"。点击表心，回到整批读数。"},s=ls(e,i),o=(c,h=!1)=>{n=c===1,_n("[data-dial]",st("[data-dial]")[c]),s.update(r,t,!n,h),i(-1)};st("[data-dial]").forEach(c=>c.onclick=()=>o(+c.dataset.dial)),o(0,!0);let a=null,l=()=>{a===null&&(a=n),o(1,!0),R("#dial-page").src=e.toDataURL("image/png")};window.addEventListener("afterprint",()=>{a!==null&&(o(+a,!0),a=null)}),window.addEventListener("beforeprint",l),window.addEventListener("proofPrint",l)}function Of(){let r=R("#bound"),t=["only","now","again","both"],e=()=>{let{ink:n,totals:i}=ys(+r.value);R("#ink-cloth").innerHTML=n,R("output[for=bound]").value=r.value+" 分钟",R("#cloth-count").textContent="306 格里，有 "+i[0]+" 格选择只人审。",R(".cloth-key").innerHTML=i.map((s,o)=>`<span><b class="${t[o]}"></b>${xs[o]} <em>${s}</em></span>`).join("")};r.oninput=e,e()}function Bf(){let r=R("#engraving"),t=R("#enter-page"),e=R("#exit-page"),n=+t.value,i=+e.value,s=a=>{t.value===e.value&&(a===t?e.value=n:t.value=i),n=+t.value,i=+e.value,R("output[for=enter-page]").value=o(n),R("output[for=exit-page]").value=o(i);let l=r.getContext("2d");l.clearRect(0,0,r.width,r.height),ns(l,0,0,r.width,r.height,n,i,"wait"),r.setAttribute("aria-label","第 "+n+" 页与第 "+i+" 页的版纹")},o=a=>String(a).padStart(2,"0");t.oninput=()=>s(t),e.oninput=()=>s(e),document.fonts.ready.then(()=>s(t)),R("#keep-mark").onclick=async()=>{let a=`版纹 · ${n}与${i}.png`;Ht(await Pe(r),a,"image/png")}}function kf(){let r=st("#colophon a"),t=st(".plate"),e=matchMedia("(max-width:880px)"),n=R("#colophon"),i=R(".open-index"),s=()=>{n.classList.remove("on"),i.setAttribute("aria-expanded","false")};i.setAttribute("aria-expanded","false"),i.setAttribute("aria-controls","colophon"),i.onclick=()=>{if(n.classList.contains("on")){s();return}n.classList.add("on"),i.setAttribute("aria-expanded","true"),R("#close-index").focus()},R("#close-index").onclick=()=>{s(),i.focus()},r.forEach(a=>a.onclick=s),document.addEventListener("click",a=>{e.matches&&!a.target.closest(".open-index,#colophon")&&s()}),n.addEventListener("focusout",a=>{e.matches&&a.relatedTarget&&!n.contains(a.relatedTarget)&&a.relatedTarget!==i&&s()}),document.addEventListener("keydown",a=>{a.key==="Escape"&&n.classList.contains("on")&&(s(),i.focus())});let o=()=>{let a=0;for(let[l,c]of t.entries())c.getBoundingClientRect().top<innerHeight*.43&&(a=l);document.body.dataset.page=String(a+1),r.forEach((l,c)=>{c===a?l.setAttribute("aria-current","location"):l.removeAttribute("aria-current")})};o(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),R("#keep-check").onclick=()=>{let a=st(".check-sheet li").map((l,c)=>`## ${Re(c+1)}  ${l.querySelector("b").textContent}

${l.querySelector("span").textContent}

- [ ] 我的判断与核对依据

`).join("");Ht(`# 收笔之前，再看一遍

作品名　　　　版本　　　　时间

`+a+`把最想保留的一处拿掉。读者会少懂什么？

---
装帧手记  ·  第 124 页
`,"装帧手记 · 交稿前六问.md","text/markdown;charset=utf-8")},R("#credits").onclick=()=>R("#license").showModal(),R("#close-credit").onclick=()=>R("#license").close()}function gi(r){r.matches("input[type=range]")&&r.style.setProperty("--value",100*(+r.value-+r.min)/(+r.max-+r.min)+"%")}kf();Df();Uf();Nf();Of();Bf();$i();st("input[type=range]").forEach(gi);document.addEventListener("input",r=>gi(r.target));Ff().then(()=>{document.documentElement.dataset.print="ready"});})();
