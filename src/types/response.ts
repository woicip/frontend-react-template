export interface Response<T> {
  status: string;
  message: string;
  data: T;
  meta: ResponseMeta
}

export interface ResponseMeta {
  q: string | null;
  sort: string | null;
  order_by: string | null;
  rows_count: number;
  pagination: ResponseMetaPagination | null;
}

export interface ResponseMetaPagination {
  page: number;
  limit: number;
  totalRows: number;
  totalPages: number;
  nextPage: number | null;
  prevPage: number | null;
}