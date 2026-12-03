/* Auralis conversion audit 003: tab-session first-touch attribution; no cookies, identifiers, or network calls. */
(function installAttribution(win, doc) {
  "use strict";
  if(win.AuralisAttribution)return;
  const key="auralis_first_touch_v1";
  const keys=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"];
  const safeTag=v=>{v=String(v||"").trim();return v.length<=160&&/^[a-zA-Z0-9][a-zA-Z0-9 ._+~-]*$/.test(v)?v:"";};
  const cleanPath=v=>/^\/[a-zA-Z0-9/_-]*$/.test(v||"")?v.slice(0,160):"/";
  const external=()=>{try{const u=new win.URL(doc.referrer);if(!/^https?:$/.test(u.protocol)||u.hostname.replace(/^www\./i,"")===win.location.hostname.replace(/^www\./i,""))return "";return u.origin.slice(0,250);}catch(e){return "";}};
  const current={landing_path:cleanPath(win.location.pathname),external_referrer:external()};
  const params=new win.URLSearchParams(win.location.search);
  for(const k of keys)current[k]=safeTag(params.get(k));
  let first=current;
  try{const raw=win.sessionStorage.getItem(key);const previous=raw?JSON.parse(raw):null;if(previous&&typeof previous==="object"&&typeof previous.landing_path==="string"){first={landing_path:cleanPath(previous.landing_path),external_referrer:""};try{const u=new win.URL(previous.external_referrer);if(/^https?:$/.test(u.protocol)&&u.hostname.replace(/^www\./i,"")!==win.location.hostname.replace(/^www\./i,""))first.external_referrer=u.origin.slice(0,250);}catch(e){}for(const k of keys)first[k]=safeTag(previous[k]);}else{win.sessionStorage.setItem(key,JSON.stringify(first));}}catch(e){}
  win.AuralisAttribution={get:()=>({...first})};
})(window,document);
