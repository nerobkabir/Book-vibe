import React from "react";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const { bookId, bookName, author, image, rating, category, tags } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-lg transition duration-300">
        {/* Image */}
        <div className="flex justify-center bg-gray-200 p-4 rounded-lg">
          <img
            src={image}
            alt={bookName}
            className="h-44 object-contain rounded-md"
          />
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-4 mb-2">
          {tags?.map((tag, i) => (
            <span
              key={i}
              className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Book Name */}
        <h2 className="text-lg font-semibold text-gray-800">{bookName}</h2>
        <p className="text-sm text-gray-500 mb-1">
          By : <span className="font-medium">{author}</span>
        </p>

        {/* Category and Rating */}
        <div className="border-t-1 border-dashed mt-4">

        </div>
        <div className="flex justify-between items-center text-sm text-gray-500  border-gray-100 mt-3 pt-2">
          <span>{category}</span>
          <span className="flex items-center gap-1">
            {rating.toFixed(2)} <span>⭐</span>

          </span>
        </div>
      </div>
    </Link>
  );
};

export default Book;
