import React from 'react';
import { FaRegBookmark, FaShareAlt, FaEye, FaStar } from 'react-icons/fa';
import { format } from 'date-fns';

const NewsCard = ({ news }) => {
  const {
    title,
    image_url,
    thumbnail_url,
    details,
    author,
    rating,
    total_view,
    tags,
  } = news;

  return (
    <div className="card bg-base-100 border border-base-200 rounded-xl p-4 flex flex-col gap-3">

      {/* Author Row */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm">{author?.name}</p>
            <p className="text-xs text-gray-400">
              {author?.published_date
                ? format(new Date(author.published_date), 'yyyy-MM-dd')
                : ''}
            </p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-400">
          <button className="hover:text-secondary">
            <FaRegBookmark />
          </button>
          <button className="hover:text-secondary">
            <FaShareAlt />
          </button>
        </div>
      </div>

      {/* Title */}
      <h2 className="font-bold text-base hover:text-primary cursor-pointer underline">
        {title}
      </h2>

      {/* Thumbnail */}
      <img
        src={thumbnail_url || image_url}
        alt={title}
        className="w-full h-48 object-cover rounded-lg"
      />

      {/* Tags + Description */}
      <div className="text-sm text-gray-500">
        <span>
          {tags && tags.length > 0 && (
            <span className="font-medium text-gray-600">
              Tag Cloud Tags: {tags.join(', ')} —{' '}
            </span>
          )}
          {details?.slice(0, 120)}...
        </span>
        <span className="text-secondary font-semibold cursor-pointer ml-1">
          Read More
        </span>
      </div>

      {/* Divider */}
      <div className="divider my-0"></div>

      {/* Rating + Views */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.round(rating?.number)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              }
            />
          ))}
          <span className="text-sm font-semibold ml-1">{rating?.number}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>

    </div>
  );
};

export default NewsCard;
