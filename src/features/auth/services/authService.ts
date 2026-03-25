import client from '../../../libs/axios';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  token: string;
}

export const registerUser = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const { data } = await client.post<{ data: AuthResponse }>('/auth/register', payload);
  return data.data;
};

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await client.post<{ data: AuthResponse }>('/auth/login', payload);
  return data.data;
};

export const fetchProfile = async (): Promise<AuthResponse> => {
  const { data } = await client.get<{ data: AuthResponse }>('/auth/profile');
  return data.data;
};
