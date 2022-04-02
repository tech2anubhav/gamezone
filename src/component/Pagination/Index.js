import React from "react";

export default function Pagination(props) {
  const { pageNo, setPageNo, limit, setLimit, totalPages, totalEntries } =
    props;

  // navigate to page (pre / next)
  const handlePageNo = (value) => {
    if (pageNo !== value && value > 0 && value <= totalPages) {
      setPageNo(value);
      return 1;
    }
    return 0;
  };

  // handle entries per page
  const handleEntries = (value) => {
    value !== limit && setLimit(value);
  };

  // get pagination
  const handlePagination = () => {
    let pages = [];

    pages[0] = (
      <>
        <li className={pageNo < 4 ? "page-item disabled" : "page-item"}>
          <button className={"page-link"} onClick={() => handlePageNo(1)}>
            <i className="fas fa-angle-double-left" />
          </button>
        </li>
        <li className={pageNo === 1 ? "page-item disabled" : "page-item"}>
          <button
            className={"page-link"}
            onClick={() => handlePageNo(pageNo - 1)}
          >
            <i className="fas fa-angle-left" />
          </button>
        </li>
      </>
    );

    let c = 0;

    for (let i = pageNo > 3 ? pageNo - 2 : 1; i <= totalPages; i++) {
      c++;
      pages[i] = (
        <li className={pageNo === i ? "page-item active" : "page-item"}>
          <button className="page-link" onClick={() => handlePageNo(i)}>
            {i}
          </button>
        </li>
      );
      if (c > 5) {
        pages[i++] = (
          <>
            <li
              className={
                pageNo === totalPages ? "page-item disabled" : "page-item"
              }
            >
              <button
                className={"page-link"}
                onClick={() => handlePageNo(pageNo + 1)}
              >
                <i className="fas fa-angle-right" />
              </button>
            </li>
            <li
              className={
                pageNo === totalPages ? "page-item disabled" : "page-item"
              }
            >
              <button
                className={"page-link"}
                onClick={() => handlePageNo(totalPages)}
              >
                <i className="fas fa-angle-double-right" />
              </button>
            </li>
          </>
        );

        return pages;
      }
    }

    pages[totalPages + 1] = (
      <>
        <li
          className={pageNo === totalPages ? "page-item disabled" : "page-item"}
        >
          <button
            className={"page-link"}
            onClick={() => handlePageNo(pageNo + 1)}
          >
            <i className="fas fa-angle-right" />
          </button>
        </li>
        <li
          className={
            pageNo > totalPages - 3 ? "page-item disabled" : "page-item"
          }
        >
          <button
            className={"page-link"}
            onClick={() => handlePageNo(pageNo + 1)}
          >
            <i className="fas fa-angle-double-right" />
          </button>
        </li>
      </>
    );
    return pages;
  };

  return (
    <div className="pagination_main">
      <div className="pagination">
        <div className="page-item">
          <div className="entries_per_page">
            <div className="font-size">
              Showing [ {limit * pageNo - limit + 1} -{" "}
              {totalEntries >= limit * pageNo ? limit * pageNo : totalEntries} ]
              of {totalEntries}
            </div>
            <select
              className="page-link"
              name="entries_per_page"
              onChange={(e) => handleEntries(e.target.value)}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              ))
            </select>
          </div>
        </div>
      </div>
      <ul className="pagination ul">{handlePagination()}</ul>
    </div>
  );
}
