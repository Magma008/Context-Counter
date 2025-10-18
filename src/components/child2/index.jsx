import { useContext } from "react";
import { CounterContext } from "../../context/counter";

const Child2 = () => {
  const [_, dispatch] = useContext(CounterContext)
  return (
    <div className="border-2 border-orange-500 p-5 rounded-md">
      <div className="flex justify-center">
        <p className="text-3xl text-orange-500 pb-6 py-5">Child 2</p>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => dispatch({ type: "dec" })} className="px-6 transition-all duration-300 dark:hover:text-sky-600 dark:hover:bg-transparent border border-sky-500 dark:text-white pb-[4px] py-[2.5px] cursor-pointer bg-sky-600 text-2xl rounded-md leading-6">
          -
        </button>
        <button onClick={() => dispatch({ type: "inc" })} className="px-6 transition-all duration-300 dark:hover:text-sky-600 dark:hover:bg-transparent border border-sky-500 dark:text-white pb-[4px] py-[2.5px] cursor-pointer bg-sky-600 text-2xl rounded-md leading-6">
          +
        </button>
      </div>
    </div>
  );
};

export default Child2;
