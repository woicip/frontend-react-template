import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/input";
import { LoaderCircleIcon, LockIcon, UserIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { LoginSchema, type LoginSchemaType } from "../schema/login-schema";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useLogin } from "../hooks/use-login";
import { env } from "@/config/env";
import { USER_ROUTE } from "@/constants/route";
import { useNavigate } from "react-router";
import gradient1 from "@/assets/images/gradient-1.jpg";

export default function LoginForm(){
  const login = useLogin();
  const navigate = useNavigate();

  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<LoginSchemaType>({
    resolver: valibotResolver(LoginSchema)
  })
  
  const onSignIn = async (data: LoginSchemaType) => {
    try {
      const res = await login.mutateAsync({ username: data.username, password: data.password });
      
      const dataLocal = {
        token: res.token,
        refresh_token: res.refresh_token
      }
      
      localStorage.setItem(env.TOKEN_NAME, JSON.stringify(dataLocal));
      navigate(USER_ROUTE, { replace: true });

    } catch (error: any) {
      throw new Error(error);
    }
  }

  return (
    <div className="w-full h-full p-3 grid grid-cols-2 gap-4">
      <div className="w-full h-full p-[20px] flex flex-col gap-6 justify-between bg-white/10 rounded-[20px] relative overflow-hidden">
        <div className="w-full h-full z-[10] flex flex-col gap-6 justify-between">
          <div className="w-full py-[5px] grid grid-cols-3 gap-2 items-center">
            <div className="h-[6px] w-full rounded-full bg-white/20"></div>
            <div className="h-[6px] w-full rounded-full bg-white/20"></div>
            <div className="h-[6px] w-full rounded-full bg-white/20"></div>
          </div>

          <div className="px-[20px]">
            <h1 className="text-4xl font-semibold">
              Manage all your expenses, <br />wallets, budgets <br />in one place.
            </h1>
          </div>

          <div className="w-full h-[50px]"></div>
        </div>

        <img src={gradient1} alt="gradient" className="w-full h-full absolute left-0 top-0 object-cover object-left" />
      </div>

      <form
        onSubmit={handleSubmit(onSignIn)}
        className="w-full h-full p-[20px] rounded-[20px] flex flex-col justify-center px-[250px] xl:px-[250px] lg:px-[20px] gap-[50px]"
      >
        <div className="h-[500px] p-[20px] rounded-[20px] flex flex-col justify-between gap-[50px] border border-black/10 dark:border-white/10 dark:bg-[#1a1a1a]">
          <div className="w-full flex flex-col gap-1 items-start">
            <h1 className="text-2xl font-semibold text-left">Sign In</h1>
            <p className="text-black/50 dark:text-white/50">Dibudgetin</p>
          </div>

          <div className="flex flex-col gap-2">
            <Input
              {...register("username")}
              type="text"
              icon={<UserIcon width={18} height={18} />}
              placeholder="Username"
              className="w-full"
              error={errors.username?.message}
            />
            <Input 
              {...register("password")} 
              type="password" 
              icon={<LockIcon width={18} height={18} />} 
              placeholder="Password" 
              className="w-full" 
              error={errors.password?.message}
            />
            <Button
              type="submit"
              className="w-full"
              disabled={login.isPending}
              // icon={<LoaderCircleIcon width={18} height={18} className={`${login.isPending ? "animate-spin" : ""}`}/>}
            >
              {login.isPending && !login.isSuccess ? <LoaderCircleIcon width={18} height={18} className={"animate-spin"}/> : null}
              Sign In
            </Button>

            {
              login.isError && (
                <div>
                  <span className="text-red-500 text-small">
                    {
                      (login.error as any).response?.data?.message || 
                      login.error?.response?.data?.errors?.password.join('')
                    }
                  </span>
                </div>
              )
            }
          </div>

          <div className="flex flex-col">
            <p className="text-small text-black/50 dark:text-white/50">Don't have an account? <span className="text-primary-gradient">Sign Up</span></p>
            <p className="text-small text-black/50 dark:text-white/50">Forgot your password? <span className="text-primary-gradient">Reset Password</span></p>
          </div>
        </div>
      </form>
    </div>
  )
}