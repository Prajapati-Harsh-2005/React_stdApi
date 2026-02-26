import React from 'react';
import axios from 'axios';
class View extends React.Component {
    constructor(props) {
        super(props);
        this.state = { student_list: [] };
    }
    componentDidMount() {
        axios("https://akashsir.in/myapi/crud/student-display-api.php")
            .then(res => {
                console.log(res.data.student_list)
                this.setState({
                    student_list: res.data.student_list
                })
            })
            .catch(err => console.log("Error" + err))
    }
    render() {
        return (
            <div>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Gender</th>
                            <th>E_Mail</th>
                            <th>Mobile</th>
                        </tr>
                    </thead>
                    <tbody>

                        {this.state.student_list.map((value, index) => {
                            return (
                                <tr key={index}>
                                    <td>{value.st_id}</td>
                                    <td>{value.st_name}</td>
                                    <td>{value.st_gender}</td>
                                    <td>{value.st_email}</td>
                                    <td>{value.st_mobileno}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default View;