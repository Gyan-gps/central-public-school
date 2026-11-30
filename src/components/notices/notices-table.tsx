"use client";

import { useState } from "react";
import { noticeRecords } from "@/data/notices";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function NoticesTable() {
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("all");
  const [query, setQuery] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const filteredRecords = noticeRecords.filter((record) => {
    const [, recordMonth, recordYear] = record.date.split("-");
    const normalizedQuery = query.trim().toLowerCase();
    return (
      recordYear === year &&
      (month === "all" || Number(recordMonth) === Number(month)) &&
      (!normalizedQuery ||
        record.circular.toLowerCase().includes(normalizedQuery) ||
        record.subject.toLowerCase().includes(normalizedQuery))
    );
  });
  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visibleRecords = filteredRecords.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );

  function resetFilters() {
    setYear("2026");
    setMonth("all");
    setQuery("");
    setPage(1);
  }

  return (
    <section className="records-page">
      <div className="container">
        <div className="records-filter-panel">
          <div className="records-filter-heading" />
          <div className="records-filters">
            <label>
              Select Year
              <select
                value={year}
                onChange={(event) => {
                  setYear(event.target.value);
                  setPage(1);
                }}
              >
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
            </label>
            <label>
              Select Month
              <select
                value={month}
                onChange={(event) => {
                  setMonth(event.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Months</option>
                {months.map((monthName, index) => (
                  <option value={index + 1} key={monthName}>
                    {monthName}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="records-reset"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>

        <div className="records-table-panel">
          <div className="records-toolbar">
            <div>
              <h2>Notice Records</h2>
              <p>{filteredRecords.length} filtered notices</p>
            </div>
            <div className="records-actions">
              <label className="records-search">
                <span className="sr-only">Search notices</span>
                <input
                  type="search"
                  placeholder="Search by circular number or subject..."
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />
              </label>
            </div>
          </div>

          <div className="records-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Serial Number</th>
                  <th>Circular Number</th>
                  <th>Date</th>
                  <th>Subject</th>
                </tr>
              </thead>
              <tbody>
                {visibleRecords.map((record) => (
                  <tr key={record.circular}>
                    <td>{record.serial}</td>
                    <td className="circular-number">{record.circular}</td>
                    <td>{record.date}</td>
                    <td>{record.subject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visibleRecords.length === 0 && (
              <div className="records-empty">
                <strong>No notices found</strong>
                <p>Try changing the year, month or search term.</p>
                <button type="button" onClick={resetFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>

          <div className="records-pagination">
            <label>
              Records per page
              <select
                value={perPage}
                onChange={(event) => {
                  setPerPage(Number(event.target.value));
                  setPage(1);
                }}
              >
                {[10, 25, 50, 100].map((amount) => (
                  <option value={amount} key={amount}>
                    {amount}
                  </option>
                ))}
              </select>
            </label>
            <p>
              Page {currentPage} of {totalPages} · {filteredRecords.length}{" "}
              total records
            </p>
            <div>
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                Previous
              </button>
              <span>{currentPage}</span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage((value) => Math.min(totalPages, value + 1))
                }
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}