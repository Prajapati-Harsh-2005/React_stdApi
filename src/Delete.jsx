import axios from 'axios';
import React from 'react';
class Delete extends React.Component {
    constructor(props) {
        super(props);
        this.state = {  };
    }
    deleteData(){
        var myformdata = new FormData()
        myformdata.append("st_id", this.state.txt11)
        axios.post("https://akashsir.in/myapi/crud/student-delete-api.php", myformdata)
        .then(res => {
            console.log(res.data)
            if(res.data.flag === "1"){
                alert("Record Delete")
            } else {
                alert("Record failed to delete")
            }
            window.location.href = "/View"
        })
        .catch(err => console.log(err))
    }
    render() {
        return (
            <div>
                Id:- <input type='text' name='txt11' onChange={(e) => this.setState({txt11: e.target.value})}/><br/>
                <button onClick={this.deleteData.bind(this)}>Submit</button>
            </div>
        );
    }
}

export default Delete;