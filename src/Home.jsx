import React from 'react';
class Home extends React.Component {
    constructor(props) {
        super(props);
        this.state = { 
            name : "name",
         };
    }
    getData() {
        if (localStorage.getItem("name") != null){
            var a = localStorage.getItem("name")
            this.setState({name : a})
        } else {
            this.setState({msg:"No Data Found"})
        }
    }
    removeData(){
        localStorage.removeItem("id")
        localStorage.removeItem("name")
        localStorage.removeItem("gender")
        localStorage.removeItem("email")
        localStorage.removeItem("mobileno")
        window.location.href = "/Login"
    }
    componentDidMount(){
        var ans = this.getData();
        if(ans == true){

        } else {
            this.setState({msg : "Wrong Credentials"})
        }
    }
    render() {
        return (
            <div><hr/>
                <h2><b>Welcome:- {localStorage.getItem("name")}</b></h2>
                <button onClick={this.removeData.bind(this)}>Logout</button><hr/>
            </div>
        );
    }
}

export default Home;