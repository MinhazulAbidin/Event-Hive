import axiosInstance from "@/lib/axios";
import {
  SignupPayload,
  LoginPayload,
  AuthResponse,
} from "@/types/auth";

export const signupUser = async (
  payload: SignupPayload
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/signup",
    payload
  );

  return response.data;
};

export const loginUser = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/login",
    payload
  );

  return response.data;
};