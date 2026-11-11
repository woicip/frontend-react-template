import axios from "axios";
import { env } from "@/config/env";
import { minutesToMs } from "@/utils/format";
import { useQuery } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";

export interface RefreshTokenProps {
  token: string, refresh_token: string 
}

export default function RefreshToken(props: { children: ReactNode, onRefresh?: (data: RefreshTokenProps) => void }){
  const refreshToken = async (): Promise<RefreshTokenProps> => {
    const localData = localStorage.getItem(env.TOKEN_NAME);
    const data = JSON.parse(localData as string) as { token: string, refresh_token: string };
    const res = await axios.get(`${env.API_URL}auth/refresh`, {
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${data.refresh_token}`
      }
    });

    return res.data as { token: string, refresh_token: string };
  }

  const { data, isSuccess } = useQuery({
    queryKey: ['auth-refresh'],
    queryFn: refreshToken,
    refetchInterval: minutesToMs(15),
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: false
  });

  useEffect(() => {
    if(isSuccess && data){
      props.onRefresh?.(data);
    }
  }, [isSuccess, data])

  return (
    <div>
      {props.children}
    </div>
  )
}