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
import { setLoading } from "@/redux/authSlice";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  ImagePlus,
  Loader2,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import PageContainer from "../shared/PageContainer";
import { cn } from "@/lib/utils";
import { motion as Motion } from "framer-motion";

const highlights = [
  "Build your candidate profile in under 2 minutes",
  "Upload your PDF resume once and apply anywhere",
  "Recruiters can post roles and shortlist applicants",
];

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, user } = useSelector((store) => store.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "",
    file: "",
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
    if (file) {
      const nextUrl = URL.createObjectURL(file);
      setPreviewUrl(nextUrl);
    } else {
      setPreviewUrl("");
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!input.role) {
      toast.error("Please select whether you are signing up as Student or Recruiter.");
      return;
    }

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      dispatch(setLoading(true));

      const response = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (response.data.success) {
        navigate("/login");
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error?.response?.data?.message || "Failed to create account");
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
          className="grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-border bg-card shadow-md"
        >
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-gradient-to-br from-primary to-[#49218e] p-8 text-primary-foreground">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <Sparkles className="size-3.5" />
                Join JobHunt
              </span>
              <h2 className="mt-6 text-2xl font-bold leading-snug">
                Launch your career or build your dream team.
              </h2>
              <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                Create a free account to unlock curated job alerts, direct applications, and recruiter tools.
              </p>

              <ul className="mt-8 space-y-3.5">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/10 p-4 text-xs text-white/85">
              Already have an account? Switch to login anytime to pick up where you left off.
            </div>
          </aside>

          <form onSubmit={submitHandler} className="lg:col-span-7 p-6 sm:p-10">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">Create an account</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose your role and fill in your details to get started.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>I am signing up as</Label>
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
                        htmlFor={`signup-role-${option.value}`}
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
                        <RadioGroupItem value={option.value} id={`signup-role-${option.value}`} />
                      </Label>
                    );
                  })}
                </RadioGroup>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="signup-fullname">Full Name</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="signup-fullname"
                    type="text"
                    value={input.fullname}
                    name="fullname"
                    onChange={changeEventHandler}
                    placeholder="Shubham Kumar"
                    className="pl-9 h-10"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="signup-email"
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
                  <Label htmlFor="signup-phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="signup-phone"
                      type="text"
                      value={input.phoneNumber}
                      name="phoneNumber"
                      onChange={changeEventHandler}
                      placeholder="9876543210"
                      className="pl-9 h-10"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    value={input.password}
                    name="password"
                    onChange={changeEventHandler}
                    placeholder="Create a strong password"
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

              <div className="space-y-1.5">
                <Label htmlFor="signup-photo">Profile Photo (optional)</Label>
                <label
                  htmlFor="signup-photo"
                  className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/25 px-4 py-3 text-sm hover:border-primary/40 hover:bg-muted/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Profile preview"
                        className="size-9 rounded-full object-cover border border-border shrink-0"
                      />
                    ) : (
                      <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary shrink-0">
                        <ImagePlus className="size-4" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {input.file?.name || "Upload a profile picture"}
                      </p>
                      <p className="text-xs text-muted-foreground">PNG, JPG or WEBP</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
                    Browse
                  </span>
                  <input
                    id="signup-photo"
                    accept="image/*"
                    type="file"
                    onChange={changeFileHandler}
                    className="sr-only"
                  />
                </label>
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
                  Creating account...
                </>
              ) : (
                "Sign up"
              )}
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-primary hover:underline">
                Login
              </Link>
            </p>
          </form>
        </Motion.div>
      </PageContainer>
    </div>
  );
};

export default Signup;
