export type ApiResponse<T> = {
    total: number;
    page: number;
    limit: number;
    data: T[];
}