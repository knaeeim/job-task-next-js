import React from "react";
import { products } from "@/data/product";

const page = () => {
    return (
        <div className="my-10">
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-center">Browse our all Products</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 justify-items-center items-center px-10">
                {products.map((product) => {
                    return (
                        <div
                            key={product.id}
                            className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    className="h-72 w-full object-cover"
                                    src={product.image}
                                    alt="Shoes"
                                />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">
                                    {product.name}
                                    <div className="badge badge-secondary">
                                        NEW
                                    </div>
                                </h2>
                                <p>
                                    A card component has a figure, a body part,
                                    and inside body there are title and actions
                                    parts
                                </p>
                                <div className="card-actions justify-center my-2">
                                    <div className="badge badge-lg badge-outline">
                                        {product.category}
                                    </div>
                                    <div className="badge badge-lg badge-primary">
                                        Price: ${product.price}
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <button className="btn btn-primary w-full rounded-xl">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default page;
