import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import type { User } from "@supabase/supabase-js";

export interface FarmRecord {
  id: string;
  crop: string;
  date: string;
  notes: string;
}

interface FarmerState {
  isLoggedIn: boolean;
  name: string;
  email: string;
  farmerId: string;
  records: FarmRecord[];
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  fetchRecords: () => Promise<void>;
  addRecord: (record: Omit<FarmRecord, "id">) => Promise<void>;
  deleteRecord: (id: string) => Promise<void>;
}

const FarmerContext = createContext<FarmerState | undefined>(undefined);

export const FarmerProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [farmerId, setFarmerId] = useState("");
  const [records, setRecords] = useState<FarmRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const setUserState = async (user: User) => {
    setFarmerId(user.id);
    setEmail(user.email || "");
    setIsLoggedIn(true);
    // Fetch profile name
    const { data: profile } = await supabase
      .from("profiles")
      .select("name")
      .eq("user_id", user.id)
      .single();
    setName(profile?.name || user.user_metadata?.name || "Farmer");
  };

  const clearUserState = () => {
    setIsLoggedIn(false);
    setName("");
    setEmail("");
    setFarmerId("");
    setRecords([]);
  };

  useEffect(() => {
    // Listen for auth changes FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await setUserState(session.user);
        } else {
          clearUserState();
        }
      }
    );

    // Then check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserState(session.user);
      }
      setInitialized(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast({ title: "Login Failed", description: error.message, variant: "destructive" });
        return false;
      }
      return true;
    } catch (error: any) {
      toast({ title: "Login Failed", description: error.message, variant: "destructive" });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });
      if (error) {
        toast({ title: "Registration Failed", description: error.message, variant: "destructive" });
        return false;
      }
      toast({ title: "Success!", description: "Account created. You can now log in." });
      return true;
    } catch (error: any) {
      toast({ title: "Registration Failed", description: error.message, variant: "destructive" });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    clearUserState();
  };

  const fetchRecords = async () => {
    const { data, error } = await supabase
      .from("farm_records")
      .select("id, crop, date, notes")
      .order("created_at", { ascending: false });
    if (!error && data) {
      setRecords(data);
    }
  };

  const addRecord = async (record: Omit<FarmRecord, "id">) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data, error } = await supabase
      .from("farm_records")
      .insert({ ...record, user_id: user.id })
      .select("id, crop, date, notes")
      .single();
    if (!error && data) {
      setRecords((prev) => [data, ...prev]);
    } else {
      toast({ title: "Error", description: "Failed to save record", variant: "destructive" });
    }
  };

  const deleteRecord = async (id: string) => {
    const { error } = await supabase.from("farm_records").delete().eq("id", id);
    if (!error) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
    }
  };

  if (!initialized) {
    return null; // Wait for auth to initialize
  }

  return (
    <FarmerContext.Provider
      value={{ isLoggedIn, name, email, farmerId, records, loading, login, register, logout, fetchRecords, addRecord, deleteRecord }}
    >
      {children}
    </FarmerContext.Provider>
  );
};

export const useFarmer = () => {
  const ctx = useContext(FarmerContext);
  if (!ctx) throw new Error("useFarmer must be used within FarmerProvider");
  return ctx;
};
