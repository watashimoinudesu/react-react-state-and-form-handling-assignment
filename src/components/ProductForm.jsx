import { useState } from "react";

function ProductForm() {
  const [productInfo, setProductInfo] = useState({
    name: "",
    image: "",
    price: 0,
    description: "",
    email: "",
  });
  const [errors, setError] = useState({});

  function addProductInfo(e) {
    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [e.target.name]: e.target.value,
    }));
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function validForm() {
    let newError = {};
    if (!productInfo.name) newError.name = "Name is required.";

    if (!productInfo.image) newError.image = "Image is required.";
    if (!productInfo.price) newError.price = "Price is required.";
    else if (price && price < 0)
      newError.price = "Price cannot be less than 0.";
    if (!productInfo.description)
      newError.description = "Discription is required.";
    if (!productInfo.email) newError.email = "Email is required.";
    else if (!isValidEmail(productInfo.email))
      newError.email = "Invalid email format.";

    setError(newError);
    return Object.keys(newError).length;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validForm() !== 0) return;
    alert(JSON.stringify(productInfo));
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={addProductInfo}
            // onInvalid={(e) =>
            //   e.target.setCustomValidity("Name is required.😊")
            // }
            // onInput={(e) => e.target.setCustomValidity("")}
            // required
          />
        </label>
        {errors.name && <p className="error-message">{errors.name}</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={addProductInfo}
            // onInvalid={(e) =>
            //   e.target.setCustomValidity("Image is required.😊")
            // }
            // onInput={(e) => e.target.setCustomValidity("")}
            // required
          />
        </label>
        {errors.image && <p className="error-message">{errors.image}</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            placeholder="Enter price here"
            onChange={addProductInfo}
            // onInvalid={(e) =>
            //   e.target.setCustomValidity("Price is required.😊")
            // }
            // onInput={(e) => e.target.setCustomValidity("")}
            // required
          />
        </label>
        {errors.price && <p className="error-message">{errors.price}</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={addProductInfo}
            rows={4}
            cols={30}
            // onInvalid={(e) =>
            //   e.target.setCustomValidity("Description is required.😊")
            // }
            // onInput={(e) => e.target.setCustomValidity("")}
            // required
          />
        </label>
        {errors.description && (
          <p className="error-message">{errors.description}</p>
        )}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="text"
            placeholder="Enter your email here"
            onChange={addProductInfo}
            // onInvalid={(e) =>
            //   e.target.setCustomValidity("Invalid email format.😊")
            // }
            // onInput={(e) => e.target.setCustomValidity("")}
            // required
          />
        </label>
        {errors.email && <p className="error-message">{errors.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
