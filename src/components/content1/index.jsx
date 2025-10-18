import Child1 from "../child1";
import Child2 from "../child2";

const Content1 = () => {
  // console.log(num, setNum);
  
  return (
    <div className="border-[3px] border-teal-400 p-5 rounded-md">
      <div className="flex justify-center mb-3">
        <h3 className="text-teal-400 text-3xl md:text-4xl">Container 1</h3>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Child1 />
        <Child2 />
      </div>
    </div>
  );
};

export default Content1;
