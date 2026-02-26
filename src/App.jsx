import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
import Home from './Home';
import View from './View';
import Change_Password from './Change_Password';
import Forgot_Password from './Forgot_Password';
import Delete from './Delete';
import Edit from './Edit';
function App(){
  return(
    <Router>
      <Link to="/view">View</Link> |
      <Link to="/signup">Signup</Link> |
      <Link to="/login">Login</Link> |
      <Link to="/home">Home</Link> |
      <Link to="/change-password">Change-Password</Link> |
      <Link to="/forgot-password">Forgot-Password</Link> |
      <Link to="/delete">Delete</Link> | 
      <Link to="/edit">Edit</Link> | 
      <Routes>
        <Route element={<View/>} path="/view"/>
        <Route element={<Signup/>} path="/signup"/>
        <Route element={<Login/>} path="/login"/>
        <Route element={<Home/>} path="/home"/>
        <Route element={<Change_Password/>} path="/change-password"/>
        <Route element={<Forgot_Password/>} path="/forgot-password"/>
        <Route element={<Delete/>} path='/delete'/>
        <Route element={<Edit/>} path='/edit'/>
      </Routes>
    </Router>
  )
}
export default App;