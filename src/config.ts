export const BASIC_AUTH_USER = process.env.BASIC_AUTH_USER ?? 'admin';
export const BASIC_AUTH_PASSWORD = process.env.BASIC_AUTH_PASSWORD ?? 'admin';
export const PORT = process.env.PORT ?? 3000;
export const BASE_PATH = process.env.BASE_PATH ?? '/api';
export const MAX_PAGE_SIZE = +(process.env.MAX_PAGE_SIZE ?? 1000);
