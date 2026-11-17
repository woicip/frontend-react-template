import useQueryParams from "@/hooks/use-query-params";

export default function useSort() {
  const qp = useQueryParams();
  const sort = qp.get("sort")!;
  const orderBy = qp.get("orderBy");

  const onSort = (key: string, val: string) => {
    qp.setQuery(key, val);
  }

  const onOrderBy = (key: string, val: string) => {
    qp.setQuery(key, val);
  }

  const onClick = (orderBy: string) => {
    if (sort === "desc") {
      qp.removeQuery("sort");
      qp.removeQuery("orderBy");
      return;
    }

    const sortValue = !sort ? "asc" : sort === "asc" ? "desc" : sort === "desc" ? "" : "";
    onSort("sort", sortValue);
    onOrderBy("orderBy", orderBy);
  }

  return {
    sort, orderBy,
    onSort, onOrderBy, onClick
  }
}