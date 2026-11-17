import type { ResponseMetaPagination } from '@/domain/response';
import useQueryParams from '@/hooks/use-query-params';
import { cn } from "@/utils/cn";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, FileIcon } from "lucide-react";
import { useMemo, useState, type DetailedHTMLProps, type HTMLAttributes, type ReactNode, type TableHTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
import { DropdownButton, type DropdownOptionValue } from "../button/dropdown-button";
import './table.css';
import useSort from './use-sort';


/**
 * Styled table component wrapped in a bordered, elevated container.
 *
 * Renders an outer `<div>` that handles the outer border, rounded corners, and drop shadow,
 * enclosing a native `<table>` element with theme-aware gradient backgrounds.
 *
 * @param props - Standard HTML `<table>` attributes forwarded directly to the inner `<table>` element.
 *
 * @remarks
 * - **Styling scope:** `props.className` targets the inner `<table>`, not the outer wrapper `<div>`.
 * - **Dependencies:** Requires the `cn` class-merging utility and custom Tailwind tokens
 *   (`bg-natural-gradient`, `dark:bg-dark-natural-gradient`, `dark:border-dark-border`, `shadow-primary`).
 *
 * @returns A styled table wrapped in a rounded container.
 *
 * @example
 * <Table className="w-full text-sm">
 *   <THead>
 *     <Tr>
 *       <Th>Name</Th>
 *       <Th>Role</Th>
 *     </Tr>
 *   </THead>
 *   <TBody>
 *     <Tr>
 *       <Td>Alex</Td>
 *       <Td>Admin</Td>
 *     </Tr>
 *   </TBody>
 * </Table>
 */
export function Table(props: DetailedHTMLProps<TableHTMLAttributes<HTMLTableElement>, HTMLTableElement>) {
  const className = cn("w-full border-collapse overflow-hidden rounded-[10px] bg-natural-gradient dark:bg-dark-natural-gradient", props.className)
  return (
    <div className="rounded-[10px] dark:border-dark-border border border-black/10 shadow-primary">
      <table className={className} {...props}>
        {props.children}
      </table>
    </div>
  )
}

/**
 * Placeholder component displayed when a list, table, or search query returns no results.
 *
 * Renders a centered file icon and a static "No data found" message with built-in
 * light/dark theme styling. Currently accepts no props.
 *
 * @remarks
 * - Depends on custom Tailwind theme tokens: `bg-natural-gradient`, `dark:bg-dark-natural-gradient`, and `dark:border-dark-border`.
 * - Requires `FileIcon` to be imported/available in scope.
 *
 * @returns {JSX.Element} A styled empty-state container.
 *
 * @example
 * {data.length === 0 ? <Empty /> : <DataTable data={data} />}
 */
function Empty() {
  return (
    <div className="h-[300px] py-[200px] flex flex-col items-center justify-center gap-1 h-full rounded-lg bg-natural-gradient dark:bg-dark-natural-gradient border border-black/10 dark:border-dark-border">
      <FileIcon className="text-black/50 dark:text-white/50" />
      <p className="text-center text-lg text-black/50 dark:text-white/50">No data found</p>
    </div>
  )
}

function PaginationButton(props: { children?: ReactNode, isNumber?: boolean; className?: string, disabled?: boolean; pageItem?: boolean, active?: boolean, onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={props.onClick}
      className={cn(
        "w-[36px] h-[36px] p-[8px] rounded-[10px] active:scale-[0.95]",
        !props.isNumber && "border-none cursor-default bg-transparent",
        props.pageItem ? "flex items-center justify-center bg-transparent border border-black/10 dark:border-white/10 text-white cursor-pointer" : "bg-natural-gradient dark:bg-dark-natural-gradient",
        props.active && "bg-primary-gradient border-0 text-white",
        props.disabled && "cursor-not-allowed opacity-50",
        props.className
      )}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  )
}

function TablePages(props: {
  page: number,
  totalPage: number,
  onClick: (val: number) => void
}) {
  const maxVisiblePages = 5;
  const refinedPages = useMemo(() => {
    if (props.totalPage <= 5) {
      return [...Array(props.totalPage).keys()].map((i) => i + 1);
    }

    const pages = [];
    const page = props.page;

    for (let i = 1; i <= props.totalPage; i++) {
      const syncLoop = i === page;

      if (page < maxVisiblePages && i < maxVisiblePages) {
        pages.push(i);
      }

      if (syncLoop && page >= maxVisiblePages) {
        pages.push(page);
      }

      const lastFivePages = props.totalPage - (maxVisiblePages - 1);
      if (syncLoop && (page >= maxVisiblePages) && (props.totalPage - page) < (maxVisiblePages - 1)) {
        pages.push(lastFivePages);
      }
    }

    if (pages.length === 4) {
      pages.push(5);
      pages.push('...');
      pages.push(props.totalPage);
    }

    if (pages.length === 1) {
      const firstIndex = pages[0] as number;
      pages.unshift(firstIndex - 1);
      pages.unshift('...');
      pages.unshift(1);

      pages.push(firstIndex + 1);
      pages.push('...');
      pages.push(props.totalPage);
    }

    if (pages.length === 2) {
      const value = pages[1] as number;
      pages.shift();
      pages.unshift('...');
      pages.unshift(1);

      for (let i = value + 1; i <= props.totalPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  }, [props.page, props.totalPage]);

  return (
    <>
      {
        refinedPages.map((page, i) => (
          <PaginationButton
            key={i}
            disabled={false}
            pageItem={page === Number(page)}
            active={page === props.page}
            onClick={() => typeof page === 'number' ? props.onClick(page) : null}
            isNumber={typeof page === 'number'}
            className={cn("hover:bg-white/10")}
          >
            {page}
          </PaginationButton>
        ))
      }
    </>
  )
}

function TablePagination(props: { pagination?: ResponseMetaPagination }) {
  const qp = useQueryParams();
  const [limit, setLimit] = useState<DropdownOptionValue>(
    props.pagination?.limit ?
      {
        label: props.pagination?.limit.toString(),
        value: props.pagination?.limit.toString()
      } :
      qp.get("limit") ?
        {
          label: qp.get("limit")!,
          value: qp.get("limit")!
        } : { label: "", value: "" }
  )

  const onChangeLimit = (val: DropdownOptionValue) => {
    setLimit(val);
    qp.setQuery("limit", val.value);
    qp.setSearchParams(qp.searchParams)
  }

  const onPrevPage = () => qp.setQuery("page", props.pagination?.page! - 1);

  const onPage = (val: number) => {
    qp.setQuery("page", val.toString());
  }

  const onNextPage = () => {
    qp.setQuery("page", props.pagination?.page! + 1);
  }

  const getTotalPages = useMemo(() => {
    return props.pagination?.totalPages
  }, [props.pagination?.totalRows, props.pagination?.totalPages, limit.value])

  return (
    <div className="w-full flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className='flex items-center gap-2'>
          <p className='text-black/70 dark:text-white/70'>Rows per page </p>
          <DropdownButton
            value={limit?.value}
            options={[
              { label: "5", value: "5" },
              { label: "10", value: "10" },
              { label: "20", value: "20" },
              { label: "50", value: "50" },
            ]}
            onChange={onChangeLimit}
          >
            {limit?.value}
          </DropdownButton>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <PaginationButton disabled={!props.pagination?.prevPage} onClick={onPrevPage} className="w-fit flex items-center gap-1.5 border border-white/10">
          <ChevronLeftIcon width={18} height={18} />
          <p>Previous</p>
        </PaginationButton>

        <TablePages
          page={props.pagination?.page!}
          totalPage={getTotalPages!}
          onClick={onPage}
        />

        <PaginationButton disabled={!props.pagination?.nextPage} onClick={onNextPage} className="w-fit flex items-center gap-1.5">
          <p>Next</p>
          <ChevronRightIcon width={18} height={18} />
        </PaginationButton>
      </div>
    </div>
  )
}

export function THead(props: DetailedHTMLProps<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>) {
  return (
    <thead {...props}>
      {props.children}
    </thead>
  )
}

export function Tr(props: DetailedHTMLProps<HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement>) {
  return (
    <tr {...props}>{props.children}</tr>
  )
}

interface ThProps {
  sort?: boolean;
  queryKey?: string;
}

export function Th({ className, queryKey, ...props }: ThProps & DetailedHTMLProps<ThHTMLAttributes<HTMLTableHeaderCellElement>, HTMLTableHeaderCellElement>) {
  const {
    sort, orderBy, onClick
  } = useSort();
  const clsnm = cn("py-[16px] px-[20px] font-semibold dark:text-white text-left border-b border-black/10 dark:border-white/10", className)
  if (props.sort) {
    return (
      <th className={cn(clsnm, "cursor-pointer hover:bg-black/3 dark:hover:bg-white/3")} {...props} onClick={() => onClick(queryKey!)}>
        <div className="flex items-center gap-2 select-none">
          {!sort || orderBy !== queryKey ? <ArrowUpDownIcon size={17} /> : sort === "asc" && orderBy === queryKey ? <ArrowUpIcon size={17} /> : <ArrowDownIcon size={17} />}
          {props.children}
        </div>
      </th>
    )
  }
  return (
    <th className={clsnm} {...props}>{props.children}</th>
  )
}

export function TBody(props: DetailedHTMLProps<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>) {
  return (
    <tbody {...props}>{props.children}</tbody>
  )
}

export function Td(props: DetailedHTMLProps<TdHTMLAttributes<HTMLTableDataCellElement>, HTMLTableDataCellElement>) {
  const className = cn("py-[11px] px-[20px] border-b border-black/10 dark:border-white/10", props.className)
  return (<td className={className} {...props}>{props.children}</td>)
}

Table.Pagination = TablePagination
Table.Empty = Empty