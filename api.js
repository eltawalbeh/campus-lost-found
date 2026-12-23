export const NEON_API_URL='https://br-long-flower-bgq09v2t-findback.compute.c-9.eu-central-1.aws.neon.tech';
export const apiBase=import.meta.env.DEV?'':NEON_API_URL;
export async function api(path, body, admin=false){
  const key=admin?'fb_admin_session':'fb_session';
  const token=sessionStorage.getItem(key);
  let response;
  try{response=await fetch(apiBase+'/api'+path,{method:body===undefined?'GET':'POST',credentials:'omit',headers:{...(body===undefined?{}:{'Content-Type':'application/json'}),...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});}
  catch{throw new Error('Unable to reach Neon API. Check your connection or the published app.');}
  let result;try{result=await response.json()}catch{throw new Error('Neon API returned an invalid response ('+response.status+').')}
  if(!response.ok)throw new Error(result.error||'Request failed ('+response.status+')');
  return result;
}
