import React from "react";

export default function ItemCard({ item, categoryName }) {
  return (
    <div className="item-card">
      <img
        className="item-image"
        src={item.image_url}
        alt={item.name}
        loading="lazy" //delays loading the image until it’s visible
      />
      <div className="item-body">
        <div className="item-title">{item.name}</div>
        {categoryName && <div className="item-category">{categoryName}</div>}
        {item.description && (
          <div className="item-desc">{item.description}</div>
        )}
        <div className="item-footer">
          <span className="price-tag">
            {item.price.toLocaleString("fa-IR")} تومان
          </span>
          {!item.is_available && (
            <span className="badge-unavailable">ناموجود</span>
          )}
        </div>
      </div>
    </div>
  );
}
