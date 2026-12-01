import axiosInstance from "@/lib/axios";

export const getAllEvents = async (search?: string) => {
  const res = await axiosInstance.get("/events", {
    params: search ? { search } : {},
  });

  return res.data;
};

export const getSingleEvent = async (id: number | string) => {
  const res = await axiosInstance.get(`/events/${id}`);
  return res.data;
};

import { CreateEventPayload } from "@/types/event";

export const createEvent = async (payload: CreateEventPayload) => {
  const response = await axiosInstance.post("/events", payload);

  return response.data;
};