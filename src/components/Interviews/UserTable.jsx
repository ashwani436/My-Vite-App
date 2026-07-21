import React from "react";
// import "./style.css";
import { useFetch } from "../Debounce and throlling/custom-hooks/useFetch";

export default function Users() {
   
  const USERS_MOCK_DATA = 'https://jsonplaceholder.typicode.com/users'
  const {data, loading, error} = useFetch(USERS_MOCK_DATA)
  console.log(data)
  if(loading){
    return <>Loading...</>
  }
  if (error){
    return <>Error</>
  }

  return (
    <div>
      <h1>Users Management</h1>
      <table>
      <tbody>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Username</th>
          <th>E-mail</th>
          <th>Company</th>
          <th>Phone</th>
          <th>City</th>
          <th>Zipcode</th>
          <th>Website</th>
        </tr>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.username}</td>
            <td>{item.email}</td>
            <td>{item.company.name}</td>
            <td>{item.phone}</td>
            <td>{item.address.city}</td>
            <td>{item.address.zipcode}</td>
            <td>{item.website}</td>
           </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
