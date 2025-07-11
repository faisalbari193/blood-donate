import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://blood-donate-server-iota.vercel.app/",
});

const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
