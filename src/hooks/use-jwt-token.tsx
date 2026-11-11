import { env } from "@/config/env";
import type { JWTToken } from "@/domain/auth/login/login";
import { jwtDecode } from "jwt-decode";

export function useJwtData(){
  const localData = localStorage.getItem(env.TOKEN_NAME);
  if(!localData) return null;
  
  const data = JSON.parse(localData as string) as { token: string, refresh_token: string };
  const decoded = jwtDecode(data.token) as JWTToken;
  return decoded;
}