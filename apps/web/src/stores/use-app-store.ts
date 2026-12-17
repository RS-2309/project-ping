import { create } from "zustand";

type AppSection = "chats" | "profile";
type Theme = "light" | "dark";

interface AppState {
  activeSection: AppSection;
  selectedConversationId: string | null;
  isSidebarOpen: boolean;
  theme: Theme;
  setActiveSection: (section: AppSection) => void;
  setSelectedConversation: (id: string | null) => void;
  setSidebarOpen: (isOpen: boolean) => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeSection: "chats",
  selectedConversationId: "maya",
  isSidebarOpen: true,
  theme: "light",
  setActiveSection: (section) => set({ activeSection: section }),
  setSelectedConversation: (id) => set({ selectedConversationId: id }),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
}));
