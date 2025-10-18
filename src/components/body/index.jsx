import { useContext } from "react";
import Content1 from "../content1";
import Content2 from "../content2";
import { CounterContext } from "../../context/counter";

const Body = () => {
    const [state, dispatch] = useContext(CounterContext)
    
  return (
    <div className="transition-all duration-300 dark:bg-slate-700">
      <div className="main-container">
        <div className="flex justify-center items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-[60px] dark:text-white transition-all duration-300 font-semibold">
              {state.counter}
            </h1>
            <select onChange={({ target: {value} }) => dispatch({ type: "byNum", numb: Number(value) })} className="bg-slate-300 dark:bg-emerald-500 outline-0 px-2">
              <option value="1">1</option>
              <option value="5">5</option>
              <option value="7">7</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="17">17</option>
              <option value="20">20</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0 justify-between items-center">
          <Content1 />
          <Content2 />
        </div>
      </div>
    </div>
  );
};

export default Body;
