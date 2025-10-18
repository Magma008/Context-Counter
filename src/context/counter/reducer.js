export const initialValue = {
    counter: 0,
    adder: 1,
}

export const reducer = (state, action) => {
    if (action.type == "inc") return {...state, counter: state.counter + state.adder}
    else if (action.type == "dec") return {...state, counter: ( (state.counter > 0) ? ((state.counter - state.adder) >= 0 ? (state.counter - state.adder) : (state.counter - 1)) : 0 )}
    else if (action.type == "byNum") return {...state, adder: action.numb}
    else console.log("Numeric error occured!")
}