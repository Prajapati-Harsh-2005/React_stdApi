import axios from 'axios';
import React from 'react';
class Forgot_Password extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    forgotData() {
        var myformdata = new FormData()
        myformdata.append("st_email", this.state.txt10)
        axios.post("https://akashsir.in/myapi/crud/student-forgot-password-api.php", myformdata)
            .then(res => {
                if (res.data.flag === "1") {
                    alert("Email Sent")
                } else {
                    alert("Failed to fetch")
                }
            })
    }
    render() {
        return (
            <div>
                E_Mail:- <input type='email' name='txt10' onChange={(e) => this.setState({ txt10: e.target.value })} /><br />
                <button onClick={this.forgotData.bind(this)}>Submit</button>
            </div>
        );
    }
}

export default Forgot_Password;