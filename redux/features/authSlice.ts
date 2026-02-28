import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  token: string | null;
  refresh_token: string | null;
  user: AuthUser | null;
}

const initialState: AuthState = {
  token: null,
  refresh_token: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ token: string }>) => {
      const decodeData: any = jwtDecode(action.payload.token);
      console.log("[authSlice] Decoded JWT data:", JSON.stringify(decodeData));
      console.log("[authSlice] Role from token:", decodeData?.role);
      console.log(
        "[authSlice] All fields in token:",
        Object.keys(decodeData || {}),
      );

      state.token = action.payload.token;
      state.user = {
        id: decodeData?.id,
        name: decodeData?.name,
        email: decodeData?.email,
        role: decodeData?.role,
      };

      Cookies.set("accessToken", action.payload.token, {
        path: "/",
        sameSite: "Lax",
      });
    },

    setRefreshToken: (
      state,
      action: PayloadAction<{ refresh_token: string }>,
    ) => {
      state.refresh_token = action.payload.refresh_token;
      Cookies.set("refreshToken", action.payload.refresh_token);
    },

    logout: (state) => {
      state.token = null;
      state.refresh_token = null;
      state.user = null;
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    },
  },
});

export const { setUser, setRefreshToken, logout } = authSlice.actions;
export default authSlice.reducer;
