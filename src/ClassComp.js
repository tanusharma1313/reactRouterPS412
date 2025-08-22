import React, { Component } from "react";

class MyClass extends Component{
    constructor(){
        super()
        // this.name='Hardik';
        // this.city='Pune';

        this.state={name:'hardik',city:'pune'}
    }

    change=()=>{
        this.setState({name:'tannu'})
    }
    render(){
        return(
            <>
                <h1>Good morning..!!</h1>
                <p>student name is {this.state.name}</p>
                <p>City : {this.state.city}</p>

                <button onClick={this.change}>Change</button>
            </>
        )
    }
}
export default MyClass;