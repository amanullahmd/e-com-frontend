import { http } from "../../../shared/api/http";
import type { ApiEnvelope } from "../../../shared/types/api";
import type {
  ChangePasswordRequest, LoginRequest, RegisterRequest, TokenResponse,
  UpdateProfileRequest, UserResponse,
} from "../types";

export const authApi = {
  login: (body: LoginRequest) =>
    http.post<ApiEnvelope<TokenResponse>>("/auth/login", body).then((r) => r.data.data),
  register: (body: RegisterRequest) =>
    http.post<ApiEnvelope<TokenResponse>>("/auth/register", body).then((r) => r.data.data),
  me: () => http.get<ApiEnvelope<UserResponse>>("/auth/me").then((r) => r.data.data),
  updateProfile: (body: UpdateProfileRequest) =>
    http.patch<ApiEnvelope<UserResponse>>("/auth/me", body).then((r) => r.data.data),
  changePassword: (body: ChangePasswordRequest) =>
    http.post("/auth/change-password", body).then(() => undefined),
  logout: () => http.post("/auth/logout").then(() => undefined),
  forgot: (email: string) => http.post("/auth/forgot-password", { email }),
};
