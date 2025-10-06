import { use } from "react";
import { useLocation } from "react-router";
import { CartContext } from "../Layout/RootLayout";

const PlantDetails = () => {
  const { cart, setCart } = use(CartContext);
  // const [plant, setPlant] = useState({});
  // console.log(plant);
  // const { name, category, description, price, image } = plant;
  // const { id } = useParams();

  // useEffect(() => {
  //   // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  //   //   .then((res) => res.json())
  //   //   .then((data) => setPlant(data.plants));
  //   axios(`https://openapi.programming-hero.com/api/plant/${id}`).then((data) =>
  //     setPlant(data.data.plants)
  //   );
  // }, [id]);

  //   console.log(plant.plants);

  // const { data } = useLoaderData();
  // console.log(data);

  const location = useLocation();
  console.log(location.state);
  const { image, name, description, category, price } = location.state;

  return (
    <div>
      <div className="card bg-base-100 max-w-5xl mx-auto shadow-sm ">
        <figure className="h-75">
          <img src={image} alt="" />
        </figure>
        <h2>{category}</h2>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <h1>{price}</h1>
          <p>{description}</p>
          <div className="card-actions justify-end">
            <button
              onClick={() => setCart((prev) => [...prev, location.state])}
              className="btn btn-primary"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
