import React from 'react';
import image from './image/books.jpg';

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-amber-50 to-slate-100 p-10 rounded-2xl shadow-lg my-10">
      {/* Text Section */}
      <div className="text-center md:text-left space-y-5 max-w-lg">
        <h1 className="text-4xl font-bold text-gray-800 leading-snug">
          Books to <span className="text-amber-700">freshen up</span> your bookshelf
        </h1>
        <p className="text-gray-600 text-lg">
          Explore our curated collection of books that will inspire and refresh your mind.
        </p>
        <button className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300">
          View The List
        </button>
      </div>

      {/* Image Section */}
      <div className="mt-8 md:mt-0">
        <img
          className="h-[300px] w-auto rounded-xl shadow-md hover:scale-105 transition-transform duration-500"
          src={image}
          alt="Books"
        />
      </div>
    </div>
  );
};

export default Banner;
