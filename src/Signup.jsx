import axios from 'axios';
import React from 'react';
class Signup extends React.Component {
    constructor(props) {
        super(props);
        this.state = {  };
    }
    onSubmit(){
        var myformdata = new FormData()
        myformdata.append("st_name", this.state.txt1)
        myformdata.append("st_gender", this.state.txt2)
        myformdata.append("st_email", this.state.txt3)
        myformdata.append("st_mobileno", this.state.txt4)
        myformdata.append("st_password", this.state.txt5)

        axios.post("https://akashsir.in/myapi/crud/student-add-api.php", myformdata)
        .then(res => {
            console.log(res.data)
            if(res.data.flag === "1"){
                alert("Record Added")
            } else {
                alert("Error" + res.data.message)
            }
            window.location.href = "/Login"
        })
        .catch(err => alert(err))
    }
    render() {
        return (
            <div>
                Name:- <input type='text' name='txt1' onChange={(e) => this.setState({txt1: e.target.value})}/><br/>
                Gender:- <input type='radio' value="Male" name='txt2' onChange={(e) => this.setState({txt2: e.target.value})}/>Male
                         <input type='radio' value="Female" name='txt2' onChange={(e) => this.setState({txt2: e.target.value})}/>Female<br/>
                E_Mail:- <input type='email' name='txt3' onChange={(e) => this.setState({txt3: e.target.value})}/><br/>
                Mobile:- <input type='text' name='txt4' onChange={(e) => this.setState({txt4: e.target.value})}/><br/>
                Password:- <input type='text' name='txt5' onChange={(e) => this.setState({txt5: e.target.value})}/><br/>
                <input type='button' value="Submit" onClick={this.onSubmit.bind(this)}/>
            </div>
        );
    }
}

export default Signup;