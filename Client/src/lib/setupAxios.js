import axios from "axios";
import { setUser } from "@/redux/authSlice";

let initialized = false;

export const setupAxiosInterceptors = (store) => {
  if (initialized) return;
  initialized = true;

  axios.defaults.withCredentials = true;

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const url = error?.config?.url || "";
      const isAuthAction = url.includes("/user/login") || url.includes("/user/register");

      if (status === 401 && !isAuthAction && store.getState()?.auth?.user) {
        store.dispatch(setUser(null));
      }

      return Promise.reject(error);
    }
  );
};
