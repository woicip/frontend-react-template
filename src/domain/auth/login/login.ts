export interface Login {
  status: string
  message: string
  token: string
  refresh_token: string
}

export interface JWTToken {
  id: string;
  role: string;
  username: string;
  fullname: string;
  permissions: {
    name: string;
    can_view: boolean;
    can_create: boolean;
    can_update: boolean;
    can_delete: boolean;
    can_export: boolean;
    can_import: boolean;
    children: JWTToken['permissions'][];
  }[]
}

export interface LoginUser {
  id: string
  username: string
  fullname: any
  phone_number: any
  email_address: any
  role: string
  avatar: string
  is_active: boolean
  created_at: string
  updated_at: string
}
