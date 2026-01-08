import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState({});

  function validateEmail() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let newError = {};

    if (!name.trim()) newError.name = "Name is required.";
    if (!image.trim()) newError.image = "Image URL is required.";

    if (price === "") {
      newError.price = "Price is required.";
    } else if (Number(price) < 0) {
      newError.price = "Price cannot be less than 0.";
    }

    if (!description.trim()) newError.description = "Description is required.";

    if (!email.trim()) {
      newError.email = "Email is required";
    } else if (!validateEmail(email)) {
      newError.email = "Invalid email format.";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validateForm()) {
      const data = {
        name,
        image,
        price,
        description,
        email,
      };
      alert(JSON.stringify(data));
    }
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
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {error.name && <p className="error-message">{error.name}</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        {error.image && <p className="error-message">{error.image}</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        {error.price && <p className="error-message">{error.price}</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            cols={30}
          />
        </label>
        {error.description && <p className="error-message">{error.description}</p>}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {error.email && <p className="error-message">{error.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
