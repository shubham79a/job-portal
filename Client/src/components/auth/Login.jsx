import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import PageContainer from "../shared/PageContainer";
import { cn } from "@/lib/utils";
import { motion as Motion } from "framer-motion";

const benefits = [
  "Curated openings from fast-growing tech teams",
  "One-click applications with your saved resume",
  "Real-time tracking across every application",
];

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, user } = useSelector((store) => store.auth);
  const [showPassword, setShowPassword] = useState(false);

  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!input.role) {
      toast.error("Please select whether you are logging in as Student or Recruiter.");
      return;
    }

    try {
      dispatch(setLoading(true));
      const response = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (response.data.success) {
        dispatch(setUser(response.data.user));
        navigate("/");
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error?.response?.data?.message || "Failed to login");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="flex flex-1 items-center bg-gradient-to-b from-secondary/50 via-background to-background py-8 sm:py-12">
      <PageContainer className="flex justify-center">
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid w-full max-w-4xl grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-border bg-card shadow-md"
        >
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-gradient-to-br from-primary to-[#49218e] p-8 text-primary-foreground">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <Sparkles className="size-3.5" />
                JobHunt Portal
              </span>
              <h2 className="mt-6 text-2xl font-bold leading-snug">
                Your next big opportunity starts here.
              </h2>
              <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                Sign in to manage your applications, update your profile, or review incoming talent.
              </p>

              <ul className="mt-8 space-y-3.5">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/10 p-4 text-xs text-white/85">
              Trusted by job seekers and hiring teams looking for transparent, fast hiring.
            </div>
          </aside>

          <form onSubmit={submitHandler} className="lg:col-span-7 p-6 sm:p-10">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your credentials to access your account.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>I am a</Label>
                <RadioGroup
                  value={input.role}
                  onValueChange={(value) => setInput({ ...input, role: value })}
                  className="grid grid-cols-2 gap-3"
                >
                  {[
                    { value: "student", label: "Student", icon: GraduationCap },
                    { value: "recruiter", label: "Recruiter", icon: BriefcaseBusiness },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = input.role === option.value;
                    return (
                      <Label
                        key={option.value}
                        htmlFor={`login-role-${option.value}`}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold cursor-pointer transition-all",
                          active
                            ? "border-primary bg-accent text-accent-foreground shadow-xs"
                            : "border-border hover:border-primary/30 hover:bg-muted/50"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className={cn("size-4", active ? "text-primary" : "text-muted-foreground")} />
                          {option.label}
                        </span>
                        <RadioGroupItem value={option.value} id={`login-role-${option.value}`} />
                      </Label>
                    );
                  })}
                </RadioGroup>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="login-email"
                    type="email"
                    value={input.email}
                    name="email"
                    onChange={changeEventHandler}
                    placeholder="john.doe@gmail.com"
                    className="pl-9 h-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={input.password}
                    name="password"
                    onChange={changeEventHandler}
                    placeholder="Enter your password"
                    className="pl-9 pr-10 h-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-6 h-10 w-full bg-primary hover:bg-[#5b30a6] font-semibold cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Login"
              )}
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="font-semibold text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </form>
        </Motion.div>
      </PageContainer>
    </div>
  );
};

export default Login;
