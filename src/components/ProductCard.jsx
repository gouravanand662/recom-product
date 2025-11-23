import React from "react";

export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      <div className="thumb">{item.title ? item.title.split(" ")[0] : "P"}</div>
      <div className="p-info">
        <h4 className="p-title">{item.title}</h4>
        <div className="p-meta">{item.brand} • {item.category}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div className="p-price">₹{item.price}</div>
          <div style={{color:"#6b7280", fontSize:13}}>Rating: {item.rating || "—"}</div>
        </div>
        <p style={{marginTop:8, color:"#374151", fontSize:13}}>{item.description}</p>
      </div>
    </div>
  );
}
