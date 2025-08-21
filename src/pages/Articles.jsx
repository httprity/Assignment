// src/pages/Articles.jsx
import React, { useState } from "react";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";
import { ARTICLES } from "../data/articles";
import Pagination from "../components/Pagination";


function timeAgo(input) {
  
  const date = input instanceof Date ? input : new Date(input);

  const nowMs = Date.now();
  const pastMs = date.getTime();
  const diffMs = nowMs - pastMs;

  const oneDayMs = 1000 * 60 * 60 * 24;
  const days = Math.floor(diffMs / oneDayMs);

  if (days === 0) {
    return "today";
  } else if (days === 1) {
    return "1 day ago";
  } else if (days < 7) {
    return days + " days ago";
  } else {
    const weeks = Math.floor(days / 7);
    if (weeks === 1) {
      return "1 week ago";
    } else {
      return weeks + " weeks ago";
    }
  }
}


function getStatusBadge(status) {
  let variant;
  if (status === "Published") {
    variant = "success"; // green
  } else {
    variant = "warning"; // yellow
  }
  return (
    <Badge pill bg={variant}>
      {status}
    </Badge>
  );
}

export default function Articles() {
  
  const [page, setPage] = useState(1);

  // how many rows per page
  const pageSize = 5;

  // total pages
  const totalPages = Math.ceil(ARTICLES.length / pageSize);

  
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const rowsForThisPage = ARTICLES.slice(startIndex, endIndex);

    function renderRows() {
    const rows = [];
    for (let i = 0; i < rowsForThisPage.length; i++) {
      const row = rowsForThisPage[i];
      rows.push(
        <tr key={row.id}>
          <td>{row.title}</td>
          <td>{getStatusBadge(row.status)}</td>
          <td>{timeAgo(row.edited)}</td>
        </tr>
      );
    }
    return rows;
  }

  return (
    <section className="page">
      <h1>My Articles</h1>

      <div className="card">
        <Table hover responsive className="mb-0">
          <thead>
            <tr>
              <th>Title</th>
              <th style={{ width: 140 }}>Status</th>
              <th style={{ width: 160 }}>Last Edited</th>
            </tr>
          </thead>
          <tbody>{renderRows()}</tbody>
        </Table>
      </div>

    
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </section>
  );
}
