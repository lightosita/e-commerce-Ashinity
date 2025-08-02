//import { useState } from "react";
import "./App.css";
import Navbar from "./Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Cloth from "./pages/Cloth";
import Shopdetails from "./pages/Shopdetails";
import Clothdetails from "./pages/Clothdetails";

function App() {
  // const dataSet = [
  //   { name: "walter", phone: "0706547" },
  //   { name: "ada", phone: "0906547" },
  // ];

  //const [count, setCount] = useState(0);
  //const [inputValue, setInputValue] = useState("");
  // const [listArray, setListArray] = useState([]);

  // const handleSubmit = (e) => {
  //   e.preventDefault(); // Prevents the default form submission behavior (page reload)
  //   setListArray([...listArray, inputValue]); // Adds the current inputValue to the listArray
  //   setInputValue(""); // Clears the input field after submission
  // };

  // const deleteItem = (selectedItem) => {
  //   const updatedList = listArray.filter((item) => item !== selectedItem);
  //   setListArray(updatedList);
  // };
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/*" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/products/:productId" element={<Shopdetails />} />
        <Route path="/cloth" element={<Cloth />} />
        <Route path="/cloth:Id" element={<Clothdetails />} />
      </Routes>
    </div>
    // <div>

    //   {/* <div className="list">
    //     {dataSet.map((item, index) => (
    //       <div key={index}>
    //         <p> {item.name}</p>
    //         <p> {item.phone}</p>
    //       </div>
    //     ))}
    //   </div> */}

    //   {/* <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //   </div> */}

    //   <div>
    //     <p>form of submit</p>
    //     <form onSubmit={handleSubmit}>
    //       <input
    //         type="text"
    //         value={inputValue} //Links input value to state
    //         placeholder="type name...."
    //         onChange={(e) => setInputValue(e.target.value)}
    //       />
    //       <button type="submit">Submit</button>
    //     </form>

    //     {/* displaying the list  */}
    //     <p>items in list:</p>
    //     {listArray.length === 0 ? (
    //       <p>no item yet! Add something</p>
    //     ) : (
    //       <ul>
    //         {listArray.map((item, index) => (
    //           <li key={index}>
    //             {item}

    //             <button onClick={() => deleteItem(item)}>Delete</button>
    //           </li>
    //         ))}
    //       </ul>
    //     )}
    //   </div>
    // </div>
  );
}

export default App;
