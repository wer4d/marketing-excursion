const STUDIO_KEY='studio-config-v1';
const STUDIO_DEFAULT={schema:1,price:450000,audit:350000,old:650000,horizon:3,days:3,hidden:[9]};
function studioConfig(){try{const x=JSON.parse(localStorage.getItem(STUDIO_KEY)||'{}');return {...STUDIO_DEFAULT,...Object.fromEntries(Object.keys(STUDIO_DEFAULT).filter(k=>k!=='schema'&& (k==='hidden'?Array.isArray(x[k])&&x[k].every(v=>Number.isInteger(v)&&v>=2&&v<=17):typeof x[k]==='number'&&Number.isFinite(x[k])&&x[k]>=0)).map(k=>[k,x[k]]))}}catch{return {...STUDIO_DEFAULT}}}
