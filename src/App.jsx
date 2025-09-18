import React from "react";
import Navbar from "./component/NavBar";
import "./App.css";

// import biryaniImg from "./assets/biryani.jpg";
// import burgerImg from "./assets/burger.jpg";
// import pizzaImg from "./assets/pizza.jpg";

export default function App() {
  const menuItems = [
    {
      name: "Chicken Biryani",
      title: "Spicy & Flavorful",
      description:
        "Aromatic basmati rice cooked with tender chicken, saffron, and traditional spices.",
      image: "/biryani.avif",
    },
    {
      name: "Beef Burger",
      title: "Juicy & Cheesy",
      description:
        "Grilled beef patty layered with melted cheese, lettuce, tomato, and our secret sauce.",
      image: "/burgur.jpg",
    },
    {
      name: "Margherita Pizza",
      title: "Classic Italian",
      description:
        "Fresh mozzarella, basil leaves, and tomato sauce baked to perfection in a stone oven.",
      image: "/pizza.avif",
    },
    {
      name: "Chicken Karahi",
      title: "Traditional Taste",
      description:
        "Tender chicken cooked in rich tomato gravy with ginger, garlic, and green chilies.",
      image: "/chickenKarahi.jpg",
    },
    {
      name: "Pasta Alfredo",
      title: "Creamy Delight",
      description:
        "Penne pasta tossed in creamy Alfredo sauce with mushrooms and grilled chicken.",
      image: "/PastaAlfredo.jpg",
    },
    {
      name: "Fresh Salad",
      title: "Healthy Choice",
      description:
        "Crisp lettuce, cucumbers, carrots, and cherry tomatoes drizzled with olive oil dressing.",
      image: "/FreshSalad.jpeg",
    },
  ];
  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen px-6 py-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Our Menu
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow duration-300"
            >
              <img src={item.image} alt={item.name} />
              <h3 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h3>
              <p className="text-sm text-red-500 font-medium mb-3">
                {item.title}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
              <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors">
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
