import React from "react";
import { Link, useNavigate } from "react-router";

const PlantCard = ({ plant }) => {
  const navigate = useNavigate();
  //   console.log(plant);
  const { name, price, image, category, description, id } = plant;
  return (
    <div className="card bg-base-100 shadow-sm ">
      <figure className="h-64">
        <img className="w-full h-full object-cover" src={image} alt="" />
      </figure>
      <h2>{category}</h2>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <h1>{price}</h1>
        <p>{description}</p>
        <div className="card-actions justify-end">
          {/* <Link
            state={plant}
            to={`/plant-details/${id}`}
            className="btn btn-primary"
          >
            View Details
          </Link> */}
          <button
            onClick={() => navigate(`/plant-details/${id}`, { state: plant })}
            className="btn btn-primary"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
