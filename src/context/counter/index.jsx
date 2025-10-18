import { createContext, useReducer } from "react";
import { initialValue, reducer } from "./reducer";

export const CounterContext = createContext();

const CounterProvider = ({ children }) => {
    const data = useReducer(reducer, initialValue)

    return (
        <CounterContext.Provider value={data}>{ children }</CounterContext.Provider>
    )
}

export default CounterProvider