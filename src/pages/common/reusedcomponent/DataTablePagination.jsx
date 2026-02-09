import { useEffect, useState } from "react";
import { Form, Pagination } from "react-bootstrap";

const DataTablePagination = ({
  page,
  pages,
  canPrevious,
  canNext,
  showPageJump,
  onPageChange,
  paginationMaxSize,
}) => {
  const [pageState, setPageState] = useState(page);

  const getSafePage = (_page) => {
    let p = _page;
    if (Number.isNaN(_page)) {
      p = page;
    }
    return Math.min(Math.max(p, 0), pages - 1);
  };

  const changePage = (_page) => {
    const p = getSafePage(_page);

    if (p !== pageState) {
      setPageState(p);
      onPageChange(p);
    }
  };

  const pageClick = (pageIndex) => {
    changePage(pageIndex);
  };

  const renderPages = () => {
    const totalPages = pages;
    let endPage = pages;
    const currentPage = pageState;
    let startPage = 0;
    const maxSize = paginationMaxSize;

    if (maxSize) {
      if (endPage > maxSize) {
        startPage = Math.max(currentPage + 1 - Math.floor(maxSize / 2), 1);
        endPage = startPage + maxSize - 1;
        if (endPage > totalPages) {
          endPage = totalPages;
          startPage = endPage - maxSize + 1;
        }
        startPage -= 1;
      }
    }

    const pageButtons = [];
    for (let i = startPage; i < endPage; i += 1) {
      const active = currentPage === i;
      pageButtons.push(
        <Pagination.Item key={i} active={active} onClick={() => pageClick(i)}>
          {i + 1}
        </Pagination.Item>
      );
    }
    return pageButtons;
  };

  useEffect(() => {
    setPageState(page);
  }, [page]);

  return (
    <div className="d-block d-sm-flex justify-content-between align-items-center mt-4 ">
      {showPageJump && (
        <span className="">
          Page{" "}
          <strong>
            <Form.Control
              className="d-inline me-2"
              name="pageIndex"
              type="number"
              value={pageState + 1}
              style={{ width: 70 }}
              size="sm"
              aria-label="PageIndex"
              onChange={(e) => changePage(e.target.value - 1)}
            />
            of {pages}
          </strong>{" "}
        </span>
      )}
      <nav aria-label="Page navigation" className="pagination-style-1">
        <Pagination className="mb-0 flex-wrap">
          <Pagination.Item
            disabled={!canPrevious}
            onClick={() => changePage(page - 1)}
          >
            <i className="ri-arrow-left-s-line align-middle"></i>
          </Pagination.Item>
          {renderPages()}
          <Pagination.Item
            disabled={!canNext}
            onClick={() => changePage(page + 1)}
          >
            <i className="ri-arrow-right-s-line align-middle"></i>
          </Pagination.Item>
        </Pagination>
      </nav>
    </div>
  );
};

export default DataTablePagination;
