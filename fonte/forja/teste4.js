import { Mesa3D, U } from '../cidade-dorme-/fonte/mesa.js';
window.pronto=document.fonts.load('40px "Lilita One"').then(()=>Mesa3D.criar(document.getElementById('t'),{gl:1,deitada:innerWidth>innerHeight*1.15,som:()=>{}})).then(m=>{window.mesa=m;window.U=U;return 1;});
