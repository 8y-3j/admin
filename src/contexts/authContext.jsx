"use client";

import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROLE } from "@/constants/config";
import { authService } from "@/services/auth.service";
import { useToast } from "@/providers/ToastProvider";

// interface IAuth {
//   login: boolean
//   username: string
//   active: boolean
//   credits: number
//   loading: boolean
//   role: string;
//   isSupport: boolean
//   platforms: string[]
// }

const initialAuthState = {
  login: false,
  username: "",
  active: true,
  credits: 0,
  loading: true,
  role: ROLE.reseller,
  isSupport: false,
  platforms: [],
};

const authContextDefaultValue = {
  auth: initialAuthState,
  setAuth: () => {},
  getProfile: () => {},
  logout: () => {},
};

const AuthContext = createContext(authContextDefaultValue);

export const useAuthContext = () => {
  return useContext(AuthContext);
};

export const AuthProvider = (props) => {
  const navigate = useNavigate();
  const toast = useToast();
  const [auth, setAuth] = useState(initialAuthState);

  const getProfile = () => {
    return authService
      .getProfile()
      .then((res) => {
        setAuth(authService.convertProfileToAuthState(res));
      })
      .catch((error) => {
        toast.error(error.message, "Authentication");
        processLogout();
      });
  };

  const processLogout = () => {
    authService.logout();
    setAuth((prev) => ({ ...prev, login: false, loading: false, role: ROLE.reseller }));
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  }

  const logout = () => {
    toast.success("You are logging out.");
    processLogout();
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, getProfile, logout }}>
      {props.children}
    </AuthContext.Provider>
  );
};
