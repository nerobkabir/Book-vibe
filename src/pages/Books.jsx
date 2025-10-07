import React, { Suspense } from "react";
import Book from "./Book";

const Books = ({ data }) => {
  return (
    <div className="px-5 py-10 bg-gray-50 min-h-screen">
      <h1 className="text-center text-3xl font-bold mb-8 text-gray-800">Books</h1>

      <Suspense fallback={<div>Loading...</div>}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {data.map((singleBook) => (
            <Book key={singleBook.bookId} singleBook={singleBook} />
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
