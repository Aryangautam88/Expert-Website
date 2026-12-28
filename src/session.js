import { createContext, useContext } from "react";
import { estimate } from "./data/partners";
export async function api(path, data) {
  let response, result;
  try {
    response = await fetch('/api/' + path, data ? {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),
    } : {});
    result = await response.json();
  } catch {
    throw Error('Cannot reach the server. Please try again.');
  }
  if (!response.ok) throw Object.assign(Error(result.error), {status:response.status});
  return result;
}

export const Session = createContext(null);
export const useSession = () => useContext(Session);

export function usePrice() {
  const {user} = useSession();
  return (plan,period='monthly') => estimate(plan.id,period,user?.review?.status === 'approved').total;
}
