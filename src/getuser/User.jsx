import "../getuser/User.css";
import axios from "axios";
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const User = () => {
    const [users, setUsers] = useState([])
    useEffect(() =>{
        const fetchData = async()=>{
            try{
              const  Response =  await axios.get("http://localhost:8000/api/users/")
              setUsers(Response.data)
            }catch(error){
                console.log("Error while fetching data", error)    
            }
        }
        fetchData()
    }, []);

      // ✅ DELETE FUNCTION (THIS WAS MISSING)

   const deleteUser = async (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;

  try {
    const res = await axios.delete(
      `http://localhost:8000/api/delete/user/${id}` // ✅ match backend route
    );

    toast.success(res.data.message);

    // remove user from UI
    setUsers(users.filter((user) => user._id !== id));
  } catch (error) {
    console.log("Delete error:", error.response?.data || error.message);
    toast.error("Failed to delete user");
  }
};
  return (
    <div className='userTable'>
        <Link to="/add" type="button" class="btn btn-primary">Add User<i class="fa-solid fa-user-plus"></i></Link>

        <table className='table table-bordered'>            
            <thead>
                    <tr>
                        <th scope='col'>S.No</th>
                        <th scope='col'>Name</th>
                        <th scope='col'>Email</th>
                        <th scope='col'>Address</th>
                        <th scope='col'>Actions</th>
                    </tr>
            </thead>
            <tbody>
        {users.map((user, index) => (
            <tr key={user._id || index}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td className='actionButtons'>
                <Link to={`/update/`+user._id} type="button" className="btn btn-info">
                  <i className="fa-solid fa-pen-to-square"></i>
                </Link>
               <button className="btn btn-danger" onClick={() => deleteUser(user._id)}><i className="fa-solid fa-trash"></i></button>
              </td>
            </tr>
          ))}
            </tbody>
        </table>
</div>
  )
}

export default User