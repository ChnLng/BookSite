"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Session, User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type AuthProfile = {
  id: string;
  email: string | null;
  displayName: string | null;
  role: string | null;
};

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: AuthProfile | null;
  loading: boolean;
  isAdmin: boolean;
  signInWithPassword: (email: string, password: string) => Promise<{ error?: { message: string } | null }>;
  signUpWithPassword: (email: string, password: string) => Promise<{ error?: { message: string } | null; confirmationRequired?: boolean }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AuthProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const revision = useRef(0);
  const lastSession = useRef<Session | null | undefined>(undefined);

  const syncSession = useCallback(async (next: Session | null, force = false) => {
    if (!force && lastSession.current !== undefined && lastSession.current?.access_token === next?.access_token) return;
    const seq = ++revision.current;
    const changed = lastSession.current?.user.id !== next?.user.id;
    lastSession.current = next;
    setSession(next);
    setUser(next?.user ?? null);
    if (changed) setProfile(null);
    const client = getSupabaseBrowserClient();
    if (!next || !client) { setLoading(false); return; }
    if (changed) setLoading(true);
    const current = next.user;
    const [details, role] = await Promise.allSettled([
      client.from("profiles").select("display_name").eq("id", current.id)
        .abortSignal(AbortSignal.timeout(8000)).maybeSingle(),
      fetch("/api/account/role", {
        headers: { Authorization: `Bearer ${next.access_token}` },
        cache: "no-store", signal: AbortSignal.timeout(8000),
      }).then(async response => response.ok && (await response.json()).admin === true),
    ]);
    if (seq !== revision.current) return;
    setProfile({
      id: current.id, email: current.email ?? null,
      displayName: (details.status === "fulfilled" && details.value.data?.display_name) || current.user_metadata?.full_name || null,
      role: role.status === "fulfilled" && role.value ? "admin" : null,
    });
    setLoading(false);
  }, []);

  const refreshProfile = useCallback(async () => {
    const client = getSupabaseBrowserClient();
    if (client) await syncSession((await client.auth.getSession()).data.session, true);
  }, [syncSession]);

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    if (!client) { setLoading(false); return; }
    // Supabase emits INITIAL_SESSION. Run profile queries outside its auth lock.
    let timer: number;
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, next) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void syncSession(next), 0);
    });
    return () => {
      window.clearTimeout(timer);
      subscription.unsubscribe();
      revision.current++;
      lastSession.current = undefined;
    };
  }, [syncSession]);

  const signInWithPassword = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      return { error: { message: "Configuration Supabase manquante." } };
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  }, []);

  const signUpWithPassword = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      return { error: { message: "Configuration Supabase manquante." } };
    }

    const { data, error } = await supabase.auth.signUp({ email, password, options: {
      emailRedirectTo: typeof window === "undefined" ? undefined : `${window.location.origin}${window.location.pathname}${window.location.search}`,
    } });

    if (!error && data.user && !data.session) {
      return { error: null, confirmationRequired: true };
    }

    return { error };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      router.replace("/");
      router.refresh();
      return;
    }

    try {
      await supabase.auth.signOut({ scope: "local" });
    } finally {
      setSession(null);
      setUser(null);
      setProfile(null);
      router.replace("/");
      router.refresh();
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    }
  }, [router]);

  const isAdmin = useMemo(() => {
    return profile?.id === user?.id && profile?.role === "admin";
  }, [profile, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      profile,
      loading,
      isAdmin,
      signInWithPassword,
      signUpWithPassword,
      signOut,
      refreshProfile,
    }),
    [loading, profile, refreshProfile, session, signInWithPassword, signOut, signUpWithPassword, user, isAdmin],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
