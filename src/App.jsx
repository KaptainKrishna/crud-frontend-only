import React, { useState } from "react";
import "animate.css";
import "remixicon/fonts/remixicon.css";

const App = () => {
  const [open, setOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const productModel = {
    product: "",
    price: "",
    color: "",
    discount: "",
  };

  const [product, setProduct] = useState(productModel);
  const [list, setList] = useState([]);

  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setList([...list, product]);
    setOpen(false);
    setProduct(productModel);
  };

  const handleDelete = (index) => {
    const backup = [...list];
    backup.splice(index, 1);
    setList(backup);
  };

  const handleEdit = (index) => {
    setOpen(true);
    setEditIndex(index);
    setProduct(list[index]);
  };

  const saveProduct = (e) => {
    e.preventDefault();
    const backup = [...list];
    backup[editIndex] = product;
    setList(backup);
    setProduct(productModel);
    setOpen(false);
    setEditIndex(null);
  };

  const close = () => {
    setOpen(false);
    setEditIndex(null);
    setProduct(productModel);
  };
  return (
    <div className="bg-slate-100 p-8 m-h-screen flex justify-center items-start">
      <div className="w-8/12 bg-white p-4 rounded relative">
        <div className="relative flex items-center justify-center py-8 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">CRUD APP</h1>

          <button
            onClick={() => setOpen(true)}
            className="absolute right-0 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
          >
            <i className="ri-add-line text-lg"></i>
            <span>New Product</span>
          </button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
          <table className="min-w-full bg-white">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  S/No.
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Discount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Color
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Date
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {list.map((item, index) => (
                <tr
                  className="hover:bg-gray-50 transition duration-200"
                  key={index}
                >
                  <td className="px-6 py-4 font-medium">{index + 1}</td>
                  <td className="px-6 py-4">{item.product}</td>
                  <td className="px-6 py-4">₹{item.price}</td>
                  <td className="px-6 py-4 text-green-600 font-medium">
                    {item.discount}%
                  </td>
                  <td className="px-6 py-4 text-green-600 font-medium">
                    ₹{item.price - (item.price * item.discount) / 100}
                  </td>
                  <td className="px-6 py-4 font-semibold">{item.color}</td>
                  <td className="px-6 py-4 text-gray-500">27 Apr 2026</td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="rounded-lg bg-blue-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(index)}
                        className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {open && (
          <form
            onSubmit={editIndex === null ? handleSubmit : saveProduct}
            className=" animate__animated animate__zoomIn animate__faster absolute top-28  left-40  mx-auto mt-8 max-w-3xl rounded-xl bg-white p-6 shadow-lg"
          >
            {editIndex === null ? (
              <h2 className="mb-6 text-2xl text-center font-semibold text-gray-800">
                Add New Product
              </h2>
            ) : (
              <h2 className="mb-6 text-2xl text-center font-semibold text-gray-800">
                Edit Product
              </h2>
            )}
            <button onClick={close} className="absolute top-5 right-3">
              <i className="ri-close-circle-fill"></i>
            </button>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Name
                </label>
                <input
                  required
                  value={product.product}
                  onChange={handleChange}
                  name="product"
                  type="text"
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Price
                </label>
                <input
                  required
                  value={product.price}
                  onChange={handleChange}
                  name="price"
                  type="number"
                  placeholder="Enter price"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Discount (%)
                </label>
                <input
                  required
                  value={product.discount}
                  onChange={handleChange}
                  name="discount"
                  type="number"
                  placeholder="Enter discount"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              {/* <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Amount
                </label>
                <input
                  required
                  value={product.amount}
                  onChange={handleChange}
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div> */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Color
                </label>
                <input
                  required
                  value={product.color}
                  onChange={handleChange}
                  name="color"
                  type="text"
                  placeholder="Enter color"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="reset"
                className="rounded-lg border border-gray-300 px-5 py-2 font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>

              {editIndex === null ? (
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700"
                >
                  Add Product
                </button>
              ) : (
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow-md transition hover:bg-blue-700"
                >
                  Save Product
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default App;
