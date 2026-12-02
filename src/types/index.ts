export type PaginationProps = {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export type ApiResponse<T> = {
    data: T[];
    pagination: Omit<PaginationProps, 'onPageChange'>
}

export type SingleItemApiResponse<T> = {
    data: T;
}

export type ListQueryParams = {
    page?: number,
    limit?: number | string,
}
