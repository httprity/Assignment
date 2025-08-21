// src/components/Pagination.jsx
import React from "react";

export default function Pagination(props) {
  const page = props.page;
  const totalPages = props.totalPages;
  const onChange = props.onChange;

//array of page buttons
  let buttons = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === page) {
      // current page button
      buttons.push(
        <button
          key={i}
          className="active"
          onClick={() => onChange(i)}
        >
          {i}
        </button>
      );
    } else {
      // normal page button
      buttons.push(
        <button
          key={i}
          onClick={() => onChange(i)}
        >
          {i}
        </button>
      );
    }
  }

  return (
    <div className="pagination">
     
      {page === 1 ? (
        <button disabled>‹</button>
      ) : (
        <button onClick={() => onChange(page - 1)}>‹</button>
      )}

      {buttons}

      
      {page === totalPages ? (
        <button disabled>›</button>
      ) : (
        <button onClick={() => onChange(page + 1)}>›</button>
      )}
    </div>
  );
}
