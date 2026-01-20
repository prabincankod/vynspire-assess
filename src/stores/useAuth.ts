import { immer } from "zustand/middleware/immer";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type UserDetail = {
  id: number;
  name: string;
  uname: string;
};

export interface User {
  token: string;
  details: UserDetail;
}

interface UserStore {
  whoami: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: null | boolean;
}

export const useAuth = create(
  persist<UserStore>(
    // @ts-ignore
    immer((set) => ({
      isAuthenticated: null,
      whoami: null,
      login: (user) => {
        set((state) => {
          state.whoami = {
            token: user.token,
            details: {
              id: user.details.id,
              name: user.details.name,
              uname: user.details.uname,
            },
          };
          state.isAuthenticated = true;

          return state;
        });
      },

      logout: () => {
        set((state) => {
          state.whoami = null;
          state.isAuthenticated = false;
          return state;
        });
      },
    })),

    {
      name: "auth-user", // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // login details will destroy on tab close.
    },
  ),
);
