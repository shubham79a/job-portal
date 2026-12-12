import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICANT_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const useGetAppliedJobs = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchAllAppliedJobs = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${APPLICANT_API_END_POINT}/get`, {
          withCredentials: true,
        });
        if (isMounted && response.data.success) {
          dispatch(setAllAppliedJobs(response.data.application));
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAllAppliedJobs();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return { loading };
};

export default useGetAppliedJobs;
