import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api.js';
const AuthContext = createContext(null);
const KEY = 'drawing_artist_session';
function initialSession() {
  try { const value = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return value?.accessToken && new Date(value.expiresAt).getTime() > Date.now() ? value : null; } catch { return null; }
}
export function AuthProvider({ children }) {
  const [session, setSession] = useState(initialSession);
  const [profile, setProfile] = useState(null);
  const [checking, setChecking] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [refreshKey,setRefreshKey]=useState(0);
  const logout = () => { setSession(null); setProfile(null); setAuthError(null); sessionStorage.removeItem(KEY); };
  useEffect(() => {
    if (!session?.accessToken) { setProfile(null); setAuthError(null); return; }
    if (new Date(session.expiresAt).getTime() <= Date.now()) { logout(); return; }
    let active = true;
    setChecking(true); setAuthError(null);
    api.me(session.accessToken).then((me) => { if (active) setProfile(me); }).catch((error) => { if (!active) return; if ([401, 403].includes(error.status)) logout(); else setAuthError(error); }).finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [session?.accessToken,refreshKey]);
  const login = (result) => {
    if (!result?.accessToken || !result?.expiresAt || result.role !== 'Artist') throw new Error('Invalid artist token response');
    sessionStorage.setItem(KEY, JSON.stringify(result));
    setSession(result);
  };
  const token = session && new Date(session.expiresAt).getTime() > Date.now() ? session.accessToken : null;
  const value = useMemo(() => ({ session: token ? session : null, profile, checking, authError, retryProfile: () => setRefreshKey(x=>x+1), login, logout, token, isApproved: profile?.artistStatus === 'Approved' && profile?.emailConfirmed === true }), [session, profile, checking, authError, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
