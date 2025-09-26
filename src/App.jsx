import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    
    this.state = {
      person: {
        fullName: "Jensen Ackles",
        bio: "An American actor (best known for playing Dean Winchester in Supernatural) and also a singer with the band Radio Company.",
        imgSrc:
          "/public/jensen.jpg",
        profession: "Actor and Singer",
      },
      show: false, 
      mountTime: new Date(), 
      elapsedTime: 0, 
    };
  }

  
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState({
        elapsedTime: Math.floor((new Date() - this.state.mountTime) / 1000), 
      });
    }, 1000); 
  }

  
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  
  toggleProfile = () => {
    this.setState((prevState) => ({
      show: !prevState.show, 
    }));
  };

  render() {
    const { person, show, elapsedTime } = this.state; 

    return (
      <div className="App">
        <h1>Person Profile</h1>

        
        <button onClick={this.toggleProfile}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        
        <p id="elapsedTime">Time since mount: {elapsedTime} seconds</p>

        
        {show && (
          <div className="profile">
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "300px", height: "300px", objectFit: "cover" }}
            />
            <h2>{person.fullName}</h2>
            <p>Profession: {person.profession}</p>
            <p>Bio: {person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;