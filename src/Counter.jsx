import { useReducer } from "react"

const initialState = {count : 0}

function counterReducer(state,action){
    switch(action.type){
        case "INCREMENT": return{...state, count: state.count +1};
        case "DECREMENT": return{...state, count: state.count -1};
        case "RESET": return{...state, count:0};
        case "INCREMENT_BY": return{...state, count: state.count + action.payload.amount};
        default: return{state};
    }
}

function Counter(){
    const [state,dispatch] = useReducer(counterReducer,initialState);

    return(
        <>
          <h1>Current count : {state.count}</h1>  
          <div className="controls">
            <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
            <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
            <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
            <button onClick={()=>dispatch({type:"INCREMENT_BY",payload:{amount:5}})}>+5</button>
          </div>
        </>
    )
}

export default Counter