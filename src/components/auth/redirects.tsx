import React from "react";
import { env } from "@/config/env";
import { ADMIN_ROUTE, LOGIN_ROUTE, USER_ROUTE } from "@/constants/route";
import { useJwtData } from "@/hooks/use-jwt-token";
import { Navigate, useLocation } from "react-router"

function Redirects({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const jwtData = useJwtData();

  const USER = jwtData?.role.toLowerCase() === "user";
  const ADMIN = jwtData?.role.toLowerCase() === "admin" || jwtData?.role.toLowerCase() === "super admin";
  
  const IS_IN_ROOT = location.pathname === "/";
  const IS_IN_LOGIN = location.pathname.startsWith(LOGIN_ROUTE);
  const local = localStorage.getItem(env.TOKEN_NAME);

  if(!local && IS_IN_ROOT) return <Navigate to={LOGIN_ROUTE} />
  if(!local && !IS_IN_LOGIN) return <Navigate to={LOGIN_ROUTE} /> 

  if(local && IS_IN_LOGIN) {
    if(USER) return <Navigate to={USER_ROUTE} />
    if(ADMIN) return <Navigate to={ADMIN_ROUTE} />
  }
  
  if(local && IS_IN_ROOT) {
    if(USER) return <Navigate to={USER_ROUTE} />
    if(ADMIN) return <Navigate to={ADMIN_ROUTE} />
  }
  
  return children;
}

export default Redirects;