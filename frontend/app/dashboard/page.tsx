"use client";
import { myAppHook } from "@/context/AppProvider";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface ProductType {
  title: string;
  description: string;
  cost: number;
  file: File | null;
  bannerURL: string | null;
}

const Dashboard: React.FC = () => {
  const { isLoading, authToken } = myAppHook();

  const router = useRouter();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const handleOnChangeEvent = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        [e.target.name]: e.target.files[0],
        bannerURL: URL.createObjectURL(e.target.files[0]),
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const [formData, setFormData] = useState<ProductType>({
    title: "",
    description: "",
    cost: 0,
    file: null,
    bannerURL: null,
  });

  useEffect(() => {
    if (!authToken) {
      router.push("/auth");
      return;
    }
  }, [authToken]);
  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left Side: Form */}
        <div className="col-md-6">
          <div className="card p-4">
            <h4>Add Product</h4>
            <form>
              <input
                className="form-control mb-2"
                name="title"
                value={formData.title}
                placeholder="Title"
                required
              />
              <input
                className="form-control mb-2"
                name="description"
                value={formData.description}
                placeholder="Description"
                required
              />
              <input
                className="form-control mb-2"
                name="cost"
                value={formData.cost}
                placeholder="Cost"
                type="number"
                required
              />
              <div className="mb-2">
                <Image
                  src={formData.bannerURL || "/placeholder.png"}
                  alt="Preview"
                  id="bannerPreview"
                  style={{ width: "100px", height: "100px", display: "none" }}
                />
              </div>
              <input
                className="form-control mb-2"
                type="file"
                ref={fileRef}
                id="bannerInput"
              />
              <button className="btn btn-primary" type="submit">
                Add Product
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Table */}
        <div className="col-md-6">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Banner</th>
                <th>Cost</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Sample Product</td>
                <td>
                  <Image
                    src="/sample-banner.jpg"
                    alt="Sample Banner"
                    width={50}
                    height={50}
                  />
                </td>
                <td>$100</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2">Edit</button>
                  <button className="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
