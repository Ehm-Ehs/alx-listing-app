import React from "react";
import { CardProps } from "@/interfaces";

const Card: React.FC<CardProps> = ({ title, description, image }) => {
  return (
    <div className="rounded-2xl shadow-md border p-4 bg-white">
      {image && (
        <img
          src={image}
          alt={title}
          className="rounded-lg w-full h-48 object-cover mb-4"
        />
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="text-gray-600 text-sm">{description}</p>}
    </div>
  );
};

export default Card;
