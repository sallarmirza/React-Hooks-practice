import React from "react";
// stateless component are simple functions that dont handle hooks/ states
// child component
function Box(props){
    return (
        <>
        {/* child component */}
        <h2>{props.text}</h2>
        <h3>{props.subtitle}</h3>
        </>
    )
}
export default Box;