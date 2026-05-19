import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('/categories.json')
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div>
      <h2 className="font-bold">All Categories</h2>
      <div className="mt-5 grid grid-cols-1 gap-3 ">
        {categories.map((category) => (
          <NavLink key={category.id} className={"py-1 bg-base-100 border-0 hover:bg-base-300 font-semibold text-gray-500"} to={`/category/${category.id}`}>
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
