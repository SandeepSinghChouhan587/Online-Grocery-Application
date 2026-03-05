import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
const AddProduct = () => {
  const { axios, toast } = useContext(AppContext);
  const [files, setFiles] = useState([]);
  const [name, setProductName] = useState("");
  const [description, setProductDescription] = useState("");
  const [category, setProductCategory] = useState("");
  const [price, setProductPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

 const handleAdd = async (e) => {
  e.preventDefault();

  try {
    if (files.filter(Boolean).length === 0) {
      toast.error("Please select at least one image");
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("offerPrice", offerPrice);

    // ✅ Append only valid files
    files.filter(Boolean).forEach((file) => {
      formData.append("images", file);
    });

    const { data } = await axios.post(
      "/api/product/add-product",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (data.success) {
      toast.success(data.message);

      // ✅ Reset form
      setFiles([]);
      setProductName("");
      setProductDescription("");
      setProductCategory("");
      setProductPrice("");
      setOfferPrice("");
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Product upload failed");
  }
};


  return (
    <div className="py-10 flex flex-col justify-between bg-white">
      <form className="md:p-10 p-4 space-y-5 max-w-lg" onSubmit={handleAdd}>
        <div>
          <p className="text-base font-medium">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <label key={index} htmlFor={`image${index}`}>
                  <input
                    onChange={(e) => {
                      const updatedFiles = [...files];
                      updatedFiles[index] = e.target.files[0];
                      setFiles(updatedFiles);
                    }}
                    accept="image/*"
                    type="file"
                    id={`image${index}`}
                    hidden
                  />
                  <img
                    className="max-w-24 cursor-pointer"
                    src={
                      files[index]
                        ? URL.createObjectURL(files[index])
                        : assets.upload_area
                    }
                    alt="uploadArea"
                    width={100}
                    height={100}
                  />
                </label>
              ))}
          </div>
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="product-name">
            Product Name
          </label>
          <input
            value={name}
            onChange={(e) => {
              setProductName(e.target.value);
            }}
            id="product-name"
            type="text"
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label
            className="text-base font-medium"
            htmlFor="product-description"
          >
            Product Description
          </label>
          <textarea
            value={description}
            onChange={(e) => {
              setProductDescription(e.target.value);
            }}
            id="product-description"
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>
        <div className="w-full flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setProductCategory(e.target.value)}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
          >
            <option value="">Select Category</option>
            {[
              { name: "Organic veggies" },
              { name: "Fresh Fruits" },
              { name: "Dairy products" },
              { name: "Cold Dinks" },
              { name: "Instant Food" },
              { name: "Bakery & Breads" },
              { name: "Grains & Cereals" },
            ].map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="product-price">
              Product Price
            </label>
            <input
              value={price}
              onChange={(e) => {
                setProductPrice(e.target.value);
              }}
              id="product-price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="offer-price">
              Offer Price
            </label>
            <input
              value={offerPrice}
              onChange={(e) => {
                setOfferPrice(e.target.value);
              }}
              id="offer-price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded"
        >
          ADD
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
