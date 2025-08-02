import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    totalCnt: 0,
    headCnt: 0,
    tailCnt: 0,
    isHead: true,
  }

  headImgUrl = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'

  tailImgUrl = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

  headOrTailClicked = () => {
    const tossResult = Math.floor(Math.random() * 2) === 0

    this.setState(prevState => ({
      totalCnt: prevState.totalCnt + 1,
      headCnt: tossResult ? prevState.headCnt + 1 : prevState.headCnt,
      tailCnt: !tossResult ? prevState.tailCnt + 1 : prevState.tailCnt,
      isHead: tossResult,
    }))
  }

  render() {
    const {totalCnt, headCnt, tailCnt, isHead} = this.state
    const imageUrl = isHead ? this.headImgUrl : this.tailImgUrl

    return (
      <div className="bg-container">
        <div className="innerContainer">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>
          <img src={imageUrl} alt="toss result" className="coin" />
          <br />
          <button
            type="button"
            className="Toss"
            onClick={this.headOrTailClicked}
          >
            Toss Coin
          </button>
          <div className="resultContainer">
            <p className="child">Total: {totalCnt}</p>
            <p className="child">Heads: {headCnt}</p>
            <p className="child">Tails: {tailCnt}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
