import { useEffect, useRef, useState } from 'react';
import { api, Session } from './session';

export function SessionProvider({children}) {
  const [user, setUser] = useState();
  const [offline, setOffline] = useState(false);
  const sequence = useRef(0);
  async function refresh() {
    const version = ++sequence.current;
    try {
      const result = await api('session');
      if (version !== sequence.current) return;
      setUser(result.user);
      setOffline(false);
    } catch {
      if (version === sequence.current) setOffline(true);
    }
  }
  useEffect(()=>{
    queueMicrotask(refresh);
    window.addEventListener('focus',refresh);
    window.addEventListener('hashchange',refresh);
    return ()=>{
      window.removeEventListener('focus',refresh);
      window.removeEventListener('hashchange',refresh);
    };
  },[]);
  async function submit(path,data) {
    try {
      const result = await api(path,data);
      ++sequence.current;
      setUser(result.user);
      setOffline(false);
      return result;
    } catch (error) {
      if (error.status === 401) setUser(null);
      throw error;
    }
  }
  return <Session.Provider value={{user, offline, refresh, submit}}>{children}</Session.Provider>;
}
