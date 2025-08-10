// Write your code here

import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {
  state = {number: 0}
  randomnumber = () => {
    this.setState(prevState => {
      return {number: prevState.number+1}
    })
  }
  render() {
    const {number} = this.state
    let ii
    if(number!=0){
      ii=Math.ceil(Math.random(0,100)*100)
    }
    else{
      ii=0
    }
    return (
      <div>
        <h1>Random Number</h1>
        <p>Generate a random number in the range of 0 to 100</p>
        <button onClick={this.randomnumber}>Generate</button>
        <p className="para">{ii}</p>
      </div>
    )
  }
}

export default RandomNumberGenerator
