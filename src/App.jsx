import { useEffect, useReducer } from "react";
import "./App.css";
import chef from "./images/chef.jpg";

//Header which accepts name and year as props
function Header({ name, year }) {
  return (
    <header>
      <h1>{name}'s Kitchen</h1>
      <p>Copyright {year}</p>
    </header>
  );
}
const items = [
  "Pepperoni Pizza",
  "Lobster Bisque",
  "Salmon Pate with Vegetables",
  "Ribeye Roast"
];

const dishObjects = items.map((dish, i) => ({
  id: i,
  title: dish
}));

//main component which includes restaurant information
//also includes chef photo and unordered list of menu items
//I changed the 'I want to be Open/Closed' button to reflect current status
function Main({ dishes, openStatus, onStatus }) {
  return (
    <>
      <div>
        <button onClick={() => onStatus(true)}>
          I want to be {openStatus ? "Closed" : "Open"}
        </button>
        <h2>
          Welcome to this beautiful restaurant!{" "}
          {openStatus ? "Open" : "Closed"}
        </h2>
      </div>
      <main>
        <img
          src={chef}
          height={200}
          alt="A photo of a smiling chef owner"
        />
        <ul>
          {dishes.map((dish) => (
            <li
              key={dish.id}
              style={{ listStyleType: "none" }}
            >
              {dish.title}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
//usereducer is used
function App() {
  const [status, toggle] = useReducer(
    (status) => !status,
    true
  );

  //useeffect changes the message
  useEffect(() => {
    console.log(
      `The restaurant is ${status ? "open" : "closed"}.`
    );
  }, [status]);

  //button includes toggle onclick
  return (
    <div>
      <h1>
        The restaurant is currently{" "}
        {status ? "open" : "closed"}.
      </h1>
      <button onClick={toggle}>
        {status ? "Close" : "Open"} Restaurant
      </button>
      <Header name="Alex" year={new Date().getFullYear()} />
      <Main
        dishes={dishObjects}
        openStatus={status}
        onStatus={toggle}
      />
    </div>
  );
}

export default App;
