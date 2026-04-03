import axios, { type AxiosError } from 'axios';

export function isAxiosErrorWithStatus(error: unknown, status: number): error is AxiosError {
  return axios.isAxiosError(error) && error.response?.status === status;
}

