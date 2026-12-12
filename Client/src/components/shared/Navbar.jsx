import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  BriefcaseBusiness,
  Building2,
  Home as HomeIcon,
  LogOut,
  Menu,
  SearchCheck,
  User2,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { setSearchedQuery } from "@/redux/jobSlice";
import PageContainer from "./PageContainer";
import { cn } from "@/lib/utils";

const DEFAULT_AVATAR = "https://github.com/shadcn.png";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { user } = useSelector((store) => store.auth);

  const logoutHandler = async () => {
    try {
      const response = await axios.post(`${USER_API_END_POINT}/logout`, {}, {
        withCredentials: true,
      });
      if (response.data.success) {
        dispatch(setUser(null));
        setMobileMenuOpen(false);
        navigate("/");
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to log out");
    }
  };

  const resetQuery = () => {
    dispatch(setSearchedQuery(""));
  };

  const isRecruiter = user?.role === "recruiter";

  const navItems = isRecruiter
    ? [
        { label: "Companies", to: "/admin/companies", icon: Building2 },
        { label: "Jobs", to: "/admin/jobs", icon: BriefcaseBusiness },
      ]
    : [
        { label: "Home", to: "/", icon: HomeIcon, onClick: resetQuery },
        { label: "Jobs", to: "/jobs", icon: BriefcaseBusiness },
        { label: "Browse", to: "/browse", icon: SearchCheck, onClick: resetQuery },
      ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <Link to="/" onClick={resetQuery} className="flex items-center gap-2 shrink-0">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm shadow-xs">
            JH
          </span>
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Job<span className="text-[var(--brand-accent)]">Hunt</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={item.onClick}
                className={({ isActive }) =>
                  cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {!user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <Button variant="outline" asChild className="cursor-pointer">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild className="cursor-pointer bg-primary hover:bg-[#5b30a6]">
                <Link to="/signup">Sign up</Link>
              </Button>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label="Account menu"
                  className="rounded-full ring-2 ring-transparent hover:ring-primary/30 focus-visible:outline-none focus-visible:ring-primary transition cursor-pointer"
                >
                  <Avatar className="size-9 border border-border">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || DEFAULT_AVATAR}
                      alt={user?.fullname || "Profile"}
                    />
                    <AvatarFallback className="bg-secondary text-primary font-semibold text-xs">
                      {getInitials(user?.fullname)}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72 p-4">
                <div className="flex items-center gap-3 pb-3 border-b border-border">
                  <Avatar className="size-10 border border-border">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || DEFAULT_AVATAR}
                      alt={user?.fullname || "Profile"}
                    />
                    <AvatarFallback className="bg-secondary text-primary font-semibold text-xs">
                      {getInitials(user?.fullname)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-foreground truncate">
                      {user?.fullname}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {user?.profile?.bio || user?.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1 pt-2">
                  {user?.role === "student" && (
                    <Button variant="ghost" asChild className="justify-start gap-2.5 h-9 px-2.5">
                      <Link to="/profile">
                        <User2 className="size-4 text-muted-foreground" />
                        <span>View Profile</span>
                      </Link>
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={logoutHandler}
                    className="justify-start gap-2.5 h-9 px-2.5 text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}

          <div className="md:hidden">
            <Popover open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Toggle navigation menu"
                  className="cursor-pointer"
                >
                  {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-64 p-3 md:hidden">
                <nav className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/"}
                        onClick={() => {
                          item.onClick?.();
                          setMobileMenuOpen(false);
                        }}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                            isActive
                              ? "bg-accent text-accent-foreground font-semibold"
                              : "text-foreground hover:bg-muted"
                          )
                        }
                      >
                        <Icon className="size-4 text-muted-foreground" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>

                {!user && (
                  <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2 sm:hidden">
                    <Button
                      variant="outline"
                      asChild
                      className="w-full"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Link to="/login">Login</Link>
                    </Button>
                    <Button
                      asChild
                      className="w-full bg-primary hover:bg-[#5b30a6]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Link to="/signup">Sign up</Link>
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </PageContainer>
    </header>
  );
};

export default Navbar;
