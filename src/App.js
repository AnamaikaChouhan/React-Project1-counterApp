import React,{Component} from 'react';
import './index.css';
// import React from 'react';

// class App extends Component{
//   render(){
//     return(
//      <div>
//       <h1>Hello welcome I am class component
//         </h1>
//       </div>
//     )
//   }
// }


// function App(){
//   return(
//     <div>
//       <h1>Hello I am Function component</h1>
//     </div>
//   )
// }


// class App extends Component{
// constructor(){
//   super()
//   this.state={
//     title:"Anamika",
//     age:21,
//     city:"Harda"

//   }
// }

// render(){
//   return(
//    <div>
//     <h1>{this.state.title}</h1>
//     <h1>{this.state.age}</h1>
//     <h1>{this.state.city}</h1>


//    </div>
//   )
// }
// }



// counter App
class App extends Component{
  constructor(){
    super()
    this.state={
      count:0
    }
  }
  incre=()=>{
    this.setState({count:this.state.count+1})
  }

  decre=()=>{
    if(this.state.count>0){
    this.setState({count:this.state.count-1})
    }
  }

  reset=()=>{
    this.setState({count:0})
  }



render(){
  return(
    <div className='container'>
      <h1>Counter App</h1>
      <p>{this.state.count}</p>
      <div className='btn-div'>
      <button onClick={this.decre} className='decre'>-</button>
      <button onClick={this.reset} className='reset' disabled={this.state.count===0}>Reset</button>
      <button onClick={this.incre} className='incre'>+</button>

      </div>

    </div>
  )
}
}

export default App