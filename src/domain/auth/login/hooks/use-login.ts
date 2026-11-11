import { api } from "@/lib/api"
import { useMutation } from "@tanstack/react-query";
import type { Login } from "../login";

const login = async (creds: { username: string, password: string }): Promise<Login> => {
  return new Promise<Login>((resolve, reject) => {
    setTimeout(async () => {
      try {
        const { data } = await api.post("auth/login", { username: creds.username, password: creds.password });
        resolve(data);
        
      } catch (error) {
        reject(error);
      }
    }, 1000);
  })
}

const useLogin = () => {
  return useMutation({
    mutationKey: ["auth-login"],
    mutationFn: login,
    onError: (error: any) => {
      console.log('ERROR', error?.response?.data);
      throw error;
    }
  })
}

export {
  login,
  useLogin
}