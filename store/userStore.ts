import { create } from "zustand";
import { UserStore } from "@/types";

export const useUserStore = create<UserStore>((set) => ({
  isAdmin: false,
  hydrated: false,
  setIsAdmin: (value) => set({ isAdmin: value }),
  setHydrated: (value) => set({ hydrated: value }),
}));

