import axios from 'axios';
import React from 'react';
class Login extends React.Component {
    constructor(props) {
        super(props);
        this.state = { student_list : [] };
    }
    loginData(){
        var myformdata = new FormData()
        myformdata.append("st_email", this.state.txt3)
        myformdata.append("st_password", this.state.txt5)

        axios.post("https://akashsir.in/myapi/crud/student-login-api.php", myformdata)
        .then(res => {
            console.log(res.data)
            if(res.data.flag === "1"){
                var id = res.data.st_id
                var name = res.data.st_name
                var gender = res.data.st_gender
                var email = res.data.st_email
                var mobileno = res.data.st_mobileno
                // console.log(name)
                localStorage.setItem("id", id)
                localStorage.setItem("name", name)
                localStorage.setItem("gender", gender)
                localStorage.setItem("email", email)
                localStorage.setItem("mobileno", mobileno)
                window.location.href = "/Home"
            } else {
                alert("Check Entered Email and Password Again")
            }
        })
    }
    render() {
        return (
            <div>
                E_Mail:- <input type='email' name='txt3' onChange={(e => this.setState({txt3: e.target.value}))}/><br/>
                Password:- <input type='text' name='txt4' onChange={(e) => this.setState({txt5: e.target.value})}/><br/>
                <input type='button' value="Submit" onClick={this.loginData.bind(this)}/>
            </div>
        );
    }
}

export default Login;