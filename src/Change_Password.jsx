import axios from 'axios';
import React from 'react';
class Change_Password extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    changeData() {
        var myformdata = new FormData()
        myformdata.append("st_id", this.state.txt6)
        myformdata.append("opass", this.state.txt7)
        myformdata.append("npass", this.state.txt8)
        myformdata.append("cpass", this.state.txt9)

        axios.post("https://akashsir.in/myapi/crud/student-change-password-api.php", myformdata)
            .then(res => {
                console.log(res.data)
                if (res.data.flag === "1") {
                    alert("Password changed")
                } else {
                    alert("Password failed to changed")
                }
            })
            .catch(err => console.log(err))
    }
    render() {
        return (
            <div>
                Id:- <input type='text' name='txt6' onChange={(e) => this.setState({ txt6: e.target.value })} /><br />
                Old_Password:- <input type='text' name='txt7' onChange={(e) => this.setState({ txt7: e.target.value })} /><br />
                New_Password:- <input type='text' name='txt8' onChange={(e) => this.setState({ txt8: e.target.value })} /><br />
                Confirm_Password:- <input type='text' name='txt9' onChange={(e) => this.setState({ txt9: e.target.value })} /><br />
                <button onClick={this.changeData.bind(this)}>Submit</button>
            </div>
        );
    }
}

export default Change_Password;