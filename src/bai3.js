import React, { useState } from "react";

export default function ShoppingCart() {
  const products = [
    { name: "Sách", price: 10000 },
    { name: "Bút", price: 5000 },
    { name: "Vở", price: 7000 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h2 className="text-xl font-bold">Bài 3: Giỏ hàng</h2>

      {/* Danh sách sản phẩm */}
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold">Sản phẩm</h3>
        {products.map((product, index) => (
          <div key={index} className="flex gap-2 items-center">
            <span>
              {product.name} - {product.price.toLocaleString()}₫
            </span>
            <button
              className="border rounded px-2 py-1 hover:bg-gray-100"
              onClick={() => addToCart(product)}
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>

      {/* Giỏ hàng */}
      <div className="flex flex-col gap-2 mt-4">
        <h3 className="font-semibold">Giỏ hàng</h3>
        {cart.length === 0 ? (
          <p>(Chưa có sản phẩm nào)</p>
        ) : (
          <ul className="list-disc list-inside">
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - {item.price.toLocaleString()}₫
              </li>
            ))}
          </ul>
        )}
        <p className="font-bold">
          Tổng tiền: {total.toLocaleString()}₫
        </p>
      </div>
    </div>
  );
}
