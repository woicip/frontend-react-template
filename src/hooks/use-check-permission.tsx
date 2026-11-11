import { useJwtData } from "./use-jwt-token";

export function useCheckPermission(permission_key: string){
  const userData = useJwtData();
  const permission = userData?.permissions.find((permission) => permission.name === permission_key);
  return permission;
}