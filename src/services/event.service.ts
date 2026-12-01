import axiosInstance from "@/lib/axios";

const getAllEvent = async (search?: string) => {
  const res = await axiosInstance.get("/events", {
    params: search ? { search } : {},
  });

  return res.data;
};

const getSingleEvent = async (id: number | string) => {
  const res = await axiosInstance.get(`/events/${id}`);
  return res.data;
};

export const eventService = {
  getAllEvent,
  getSingleEvent,
};
