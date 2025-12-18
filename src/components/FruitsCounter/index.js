// Write your code here
import {Component} from 'react'

import './index.css'

class FruitsCounter extends Component {
  state = {count1: 0, count2: 0}

  mangoes = () => {
    this.setState(prevState => ({count1: prevState.count1 + 1}))
  }

  bananas = () => {
    this.setState(prevState => ({count2: prevState.count2 + 1}))
  }

  render() {
    const {count1, count2} = this.state
    return (
      <div className="fruitCount">
        <div className="fruit-card">
          <h1>
            Bob ate {count1} mangoes {count2} bananas
          </h1>
          <div className="fruit-cntnr">
            <div className="card">
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                alt="mango"
              />
              <button className="btn1" type="button" onClick={this.mangoes}>
                Eat Mango
              </button>
            </div>

            <div className="card">
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                alt="banana"
              />
              <button className="btn2" type="button" onClick={this.bananas}>
                Eat Banana
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCounter
