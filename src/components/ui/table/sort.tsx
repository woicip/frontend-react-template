import useQueryParams from "@/hooks/use-query-params";
import { cn } from "@/utils/cn";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import type { DetailedHTMLProps, ReactNode, ThHTMLAttributes } from "react";
import { Th } from "./table";

export interface TableHeadSortProps {
  children: ReactNode;
  querykey: string;
}

type THSort = DetailedHTMLProps<ThHTMLAttributes<HTMLTableHeaderCellElement>, HTMLTableHeaderCellElement>

export default function THSort(props: TableHeadSortProps & THSort) {
  const qp = useQueryParams();
  const sort = qp.get("sort")!;
  const orderBy = qp.get("orderBy");

  const clsnm = cn(props.className);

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

  return (
    <Th className={clsnm} {...props}>
      <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => onClick(props.querykey)}>
        {!sort || orderBy !== props.querykey ? <ArrowUpDownIcon size={17} /> : sort === "asc" && orderBy === props.querykey ? <ArrowUpIcon size={17} /> : <ArrowDownIcon size={17} />}
        {props.children}
      </div>
    </Th>
  )
}