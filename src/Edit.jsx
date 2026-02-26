import axios from 'axios';
import React from 'react';
class Edit extends React.Component {
    constructor(props) {
        super(props);
        this.state = {  };
    }
    editData(){
        var myformdata = new FormData()
        myformdata.append("st_id", this.state.txt12)
        myformdata.append("st_name", this.state.txt13)
        myformdata.append("st_gender", this.state.txt14)
        myformdata.append("st_email", this.state.txt15)
        myformdata.append("st_mobileno", this.state.txt16)

        axios.post("https://akashsir.in/myapi/crud/student-update-api.php", myformdata)
        .then(res => {
            console.log(res.data)
            if(res.data.flag === "1"){
                alert("Record update")
            } else {
                alert("Error in update")
            }
        })
        .catch(err => console.log(err))
    }
    render() {
        return (
            <div>
                 ID:- <input type='text' name='txt12' onChange={(e) => this.setState({txt12: e.target.value})}/><br/>
                Name:- <input type='text' name='txt13' onChange={(e) => this.setState({txt13: e.target.value})}/><br/>
                Gender:- <input type='radio' name='txt14' value="Male" onChange={(e) => this.setState({txt14: e.target.value})}/>Male
                         <input type='radio' value="Female" name='txt14' onChange={(e) => this.setState({txt14: e.target.value})}/>Female<br/>
                E_Mail:- <input type='text' name='txt15' onChange={(e) => this.setState({txt15: e.target.value})}/><br/>
                Mobile:- <input type='text' name='txt16' onChange={(e) => this.setState({txt16: e.target.value})}/><br/>
                <input type='button' value="Submit" onClick={this.editData.bind(this)}/>
            </div>
        );
    }
}

export default Edit;