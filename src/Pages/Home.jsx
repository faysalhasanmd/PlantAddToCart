// import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import PlantCard from "../Components/PlantCard";
import { useLoaderData } from "react-router";

const Home = () => {
  // const [plants, setPlants] = useState([]);
  // useEffect(() => {
  //   fetch("https://openapi.programming-hero.com/api/plants")
  //     .then((res) => res.json())
  //     .then((data) => setPlants(data.plants));
  // }, []);
  // console.log(plants);
  const plants = useLoaderData();
  // console.log(plants);
  return (
    <div>
      <h1>This is Home </h1>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plants.plants?.map((plant) => (
          <PlantCard key={plant.id} plant={plant}></PlantCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
