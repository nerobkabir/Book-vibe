import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { storedBooks } from '../AddtoDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { id } = useParams();
  const find_data_int = parseInt(id);

  const data = useLoaderData();
  const book = data.find(bk => bk.bookId === find_data_int);

  if (!book) return <p>Book not found</p>;

  const { image, bookName, author, category, review, totalPages, rating, publisher,
    yearOfPublishing, tags } = book;


  const handleMark = (id) => {

    storedBooks(id);
    MySwal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
  }

  return (
    <div className="flex flex-col md:flex-row gap-10 p-10 items-start max-w-6xl mx-auto">
      {/* Left: Image */}
      <div className="bg-gray-100 p-10 rounded-2xl flex justify-center items-center">
        <img
          className="h-[600px] w-auto object-contain drop-shadow-md"
          src={image}
          alt={bookName}
        />
      </div>

      {/* Right: Details */}
      <div className="flex-1 space-y-3">
        <h1 className="text-4xl font-semibold text-gray-800">{bookName}</h1>
        <p className="text-lg text-gray-600">
          <span className="font-medium">By :</span> {author}
        </p>

        <div className="border-t border-dashed my-3"></div>
        <p className="text-gray-600 italic">{category}</p>

        <div className="border-t border-dashed my-3"></div>

        {/* Review */}
        <div>
          <h3 className="font-semibold text-lg mb-1">Review :</h3>
          <p className="text-gray-600 leading-relaxed text-justify">{review}</p>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="border-t border-dashed my-4"></div>

        {/* Info Grid */}
        <div className=" text-gray-700">
          <p>
            <span className="font-semibold ">Number of Pages:</span> {totalPages}
          </p>
          <p>
            <span className="font-semibold">Publisher:</span> {publisher}
          </p>
          <p>
            <span className="font-semibold ">Year of Publishing:</span> {yearOfPublishing}
          </p>
          <p>
            <span className="font-semibold">Rating:</span> ⭐ {rating}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button onClick={() => handleMark(id)} className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition">
            Read
          </button>
          <button className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
