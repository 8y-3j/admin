import { useCallback, useEffect, useMemo, useState } from "react";
import { Table } from "react-bootstrap";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import DataTablePagination from "@/pages/common/reusedcomponent/DataTablePagination";

import { useToast } from "@/providers/ToastProvider";

// ******************************************************
// ******************************************************
// ******************************************************

const pagerDefaultValue = {
  limit: 10,
  page: 0,
  sortBy: 0,
  sortDir: true,
};

// ******************************************************

export const DataTable = ({
  loadData,
  cols,
  defaultSortBy,
  refresh,
  externalFilter,
}) => {
  const toast = useToast();
  const defaultSortIndex = useMemo(
    () => cols.map((it) => it.accessor).indexOf(defaultSortBy),
    [cols, defaultSortBy]
  );
  const [data, setData] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [pager, setPager] = useState(pagerDefaultValue);

  const fetchData = useCallback(
    async ({ pageSize, pageIndex, sortDir, sortBy, externalFilter }) => {
      return loadData({
        page: pageIndex,
        limit: pageSize,
        sortBy,
        sortDir,
        ...externalFilter,
      })
        .then(({ list, pager }) => {
          // console.log('[fetchData]', list, pager)
          setPageCount(Math.ceil(pager.total / pager.limit));
          setData(list);
          setPager({
            limit: pageSize,
            page: pageIndex,
            sortDir,
            sortBy,
          });
        })
        .catch((e) => {
          console.log(e);
          toast.error(e.message, "Loading Data");
        });
    },
    []
  );

  useEffect(() => {
    if (refresh === 0) return;
    fetchData({
      ...pager,
      pageSize: pager.limit,
      pageIndex: pager.page,
      externalFilter,
    });
  }, [refresh, fetchData]);

  return (
    <DataTableInternal
      columns={cols}
      data={data}
      fetchData={fetchData}
      pageCount={pageCount}
      defaultSort={defaultSortIndex}
      externalFilter={externalFilter}
    />
  );
};

export const DataTableInternal = ({
  columns,
  data,
  fetchData,
  defaultSort,
  externalFilter,
  pageCount: cPageCount = 10,
  defaultPageSize = 10,
}) => {
  const [sortCol, setSortCol] = useState(defaultSort);
  const [sortDesc, setSortDesc] = useState(true);

  const tableInstance = useTable(
    {
      columns,
      data,
      pageCount: cPageCount,
      manualPagination: true,
      autoResetPage: false,
      initialState: { pageIndex: 0, pageSize: defaultPageSize },
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const {
    getTableProps, // table props from react-table
    headerGroups, // headerGroups, if your table has groupings
    getTableBodyProps, // table body props from react-table
    prepareRow, // Prepare the row (this function needs to be called for each row before getting the row props)
    state: { pageIndex, pageSize },
    setGlobalFilter,
    page, // use, page or rows
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    pageOptions,
    // _pageOptions,
    gotoPage,
    pageCount,
    setPageSize,
  } = tableInstance;

  useEffect(() => {
    fetchData({
      pageIndex,
      pageSize,
      sortBy: sortCol,
      sortDir: sortDesc,
      externalFilter,
    });
  }, [fetchData, pageIndex, pageSize]);

  return (
    <>
      <div className="e-table">
        <div className="table-responsive ">
          <Table
            {...getTableProps()}
            className=" table-bordered text-nowrap mb-0"
          >
            <thead>
              {headerGroups.map((headerGroup) => (
                <tr {...headerGroup.getHeaderGroupProps()} key={Math.random()}>
                  {headerGroup.headers
                    .filter((column) => column.show !== false)
                    .map((column) => (
                      <th
                        {...column.getHeaderProps(
                          column.getSortByToggleProps()
                        )}
                        key={Math.random()}
                        className={column.className}
                      >
                        <span className="tabletitle">
                          {column.render("Header")}
                        </span>
                        <span className="float-end">
                          {column.isSorted ? (
                            column.isSortedDesc ? (
                              <i className="fa fa-angle-down"></i>
                            ) : (
                              <i className="fa fa-angle-up"></i>
                            )
                          ) : (
                            ""
                          )}
                        </span>
                      </th>
                    ))}
                </tr>
              ))}
            </thead>
            <tbody {...getTableBodyProps()}>
              {page.map((row) => {
                prepareRow(row);
                return (
                  <tr className="" {...row.getRowProps()} key={Math.random()}>
                    {row.cells
                      .filter((cell) => cell.column.show !== false)
                      .map((cell) => {
                        return (
                          <td {...cell.getCellProps()} key={Math.random()}>
                            {cell.render("Cell")}
                          </td>
                        );
                      })}
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>

        <DataTablePagination
          page={pageIndex}
          pages={pageCount}
          canPrevious={canPreviousPage}
          canNext={canNextPage}
          showPageJump
          onPageChange={gotoPage}
          paginationMaxSize={5}
        />
      </div>
    </>
  );
};
