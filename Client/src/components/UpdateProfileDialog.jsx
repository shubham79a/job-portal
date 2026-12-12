import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { FileUp, ImagePlus, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const DEFAULT_AVATAR = "https://github.com/shadcn.png";

const formatSkillsInput = (skills) =>
  (skills || [])
    .map((s) => s?.trim())
    .filter(Boolean)
    .join(", ");

const UpdateProfileDialog = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const [photoPreview, setPhotoPreview] = useState("");

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: formatSkillsInput(user?.profile?.skills),
    file: null,
    profilePhoto: null,
  });

  useEffect(() => {
    if (open) {
      setInput({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: formatSkillsInput(user?.profile?.skills),
        file: null,
        profilePhoto: null,
      });
      setPhotoPreview("");
    }
  }, [open, user]);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file: file || null });
  };

  const photoChangeHandler = (e) => {
    const photo = e.target.files?.[0];
    setInput({ ...input, profilePhoto: photo || null });
    if (photo) {
      setPhotoPreview(URL.createObjectURL(photo));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const normalizedSkills = input.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .join(",");

      const formData = new FormData();
      formData.append("fullname", input.fullname.trim());
      formData.append("email", input.email.trim());
      formData.append("phoneNumber", String(input.phoneNumber).trim());
      formData.append("bio", input.bio.trim());
      formData.append("skills", normalizedSkills);
      if (input.file instanceof File) {
        formData.append("file", input.file);
      }
      if (input.profilePhoto instanceof File) {
        formData.append("profilePhoto", input.profilePhoto);
      }

      const response = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      if (response.data.success) {
        dispatch(setUser(response.data.user));
        toast.success("Profile updated successfully");
        setOpen(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const displayedAvatar = photoPreview || user?.profile?.profilePhoto || DEFAULT_AVATAR;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
          <DialogDescription>
            Keep your photo, personal details, skills, and resume up to date.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler} className="space-y-4 pt-2">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/20 p-3">
            <img
              src={displayedAvatar}
              alt="Profile preview"
              className="size-14 rounded-full object-cover border border-border shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">Profile Photo</p>
              <p className="text-xs text-muted-foreground truncate">
                {input.profilePhoto?.name || "PNG, JPG or WEBP (max 5 MB)"}
              </p>
            </div>
            <label
              htmlFor="profile-photo-upload"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted cursor-pointer shrink-0"
            >
              <ImagePlus className="size-3.5" />
              <span>Change</span>
              <input
                id="profile-photo-upload"
                type="file"
                accept="image/*"
                onChange={photoChangeHandler}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input
                id="profile-name"
                name="fullname"
                type="text"
                placeholder="Write your full name"
                value={input.fullname}
                onChange={changeEventHandler}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-phone">Phone Number</Label>
              <Input
                id="profile-phone"
                name="phoneNumber"
                value={input.phoneNumber}
                placeholder="Write your phone number"
                onChange={changeEventHandler}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              name="email"
              type="email"
              placeholder="Write your email address"
              value={input.email}
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-bio">Bio</Label>
            <Input
              id="profile-bio"
              name="bio"
              value={input.bio}
              placeholder="A brief headline about yourself"
              onChange={changeEventHandler}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-skills">Skills</Label>
            <Input
              id="profile-skills"
              name="skills"
              value={input.skills}
              placeholder="Separated with commas (e.g. React, Node.js)"
              onChange={changeEventHandler}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-resume">Resume (PDF)</Label>
            <label
              htmlFor="profile-resume"
              className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/25 px-4 py-3 text-sm hover:border-primary/40 hover:bg-muted/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary shrink-0">
                  <FileUp className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {input.file?.name || user?.profile?.resumeOriginalName || "Upload your resume"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {input.file ? "New PDF selected" : "PDF format"}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
                Browse
              </span>
              <input
                id="profile-resume"
                name="file"
                type="file"
                accept="application/pdf"
                onChange={fileChangeHandler}
                className="sr-only"
              />
            </label>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-[#5b30a6] cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
