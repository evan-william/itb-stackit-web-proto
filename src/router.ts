import {useSyncExternalStore} from 'react'
export function go(path:string,replace=false){if(replace){history.replaceState(null,'','#/'+path);window.dispatchEvent(new Event('hashchange'))}else location.hash='/'+path}
const listen=(f:()=>void)=>{window.addEventListener('hashchange',f);return ()=>window.removeEventListener('hashchange',f)}
export const useRoute=()=>useSyncExternalStore(listen,()=>location.hash.slice(2))

