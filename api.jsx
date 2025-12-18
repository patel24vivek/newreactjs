import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const [editing, setEditing] = useState(null);

  // LOAD USERS
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:4098/reg-info");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // CREATE USER
  const addUser = async () => {
    await axios.post("http://localhost:4098/reg", form);
    setForm({ username: "", email: "", phone: "" });
    fetchData();
  };

  // DELETE USER
  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:4098/reg/${id}`);
    fetchData();
  };

  // UPDATE USER
  const updateUser = async () => {
    await axios.put(`http://localhost:4098/reg/${editing._id}`, editing);
    setEditing(null);
    fetchData();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      {/* ADD USER FORM */}
      <div>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      <ul>
        {products.map((item) => (
          <div key={item._id} style={{ marginBottom: "20px" }}>
            {editing?._id === item._id ? (
              <>
                <input
                  value={editing.username}
                  onChange={(e) =>
                    setEditing({ ...editing, username: e.target.value })
                  }
                />
                <input
                  value={editing.email}
                  onChange={(e) =>
                    setEditing({ ...editing, email: e.target.value })
                  }
                />
                <input
                  value={editing.phone}
                  onChange={(e) =>
                    setEditing({ ...editing, phone: e.target.value })
                  }
                />

                <button onClick={updateUser}>Save</button>
                <button onClick={() => setEditing(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h1>{item.username}</h1>
                <span>{item.email}</span>
                <p>phone number :- {item.phone}</p>

                <button onClick={() => setEditing(item)}>Edit</button>
                <button onClick={() => deleteUser(item._id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
