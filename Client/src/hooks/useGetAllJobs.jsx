import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const useGetAllJobs = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchAllJobs = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${JOB_API_END_POINT}/get`, {
          withCredentials: true,
        });
        if (isMounted && response.data.success) {
          dispatch(setAllJobs(response.data.jobs));
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAllJobs();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return { loading };
};

export default useGetAllJobs;
