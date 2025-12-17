import React from "react";

export default function CategoryFilter({
  categories,
  activeCategoryId,
  onChange,
}) {
  return (
    
    <div className="category-filter"> 
 {/* add "active" classname if no category is selected */}
 {/* onClick --> set value of onChange to null tho show all items */}
      <button
        className={"category-button" + (!activeCategoryId ? " active" : "")} 
        onClick={() => onChange(null)}
      >
        همه
      </button>
      {/* Creates a button for each category */}
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={
            "category-button" + (activeCategoryId === cat.id ? " active" : "")
          }
          onClick={() => onChange(cat.id)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
