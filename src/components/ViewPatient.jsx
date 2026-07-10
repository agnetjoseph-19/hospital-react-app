import React, { useEffect, useState } from 'react'
import Navigationbar from './Navigationbar'
import axios from 'axios'

const ViewPatient = () => {
    const [data, ChangeData]=useState([])

    const fetchData =()=>{


        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/hospital-data.json").then(

            (Response)=>{

                ChangeData(Response.data)
            }

        ).catch()
    }

    useEffect(

        ()=>{

            fetchData()
        },[]
    )
  return (
    <div>
        <Navigationbar />
        <table class="table">
  <thead>
    <tr>
      <th scope="col">Patient ID</th>
      <th scope="col">Name</th>
      <th scope="col">Age</th>
      <th scope="col">Gender</th>
      <th scope="col">Blood Group</th>
      <th scope="col">Doctor</th>
      <th scope="col">Room</th>
      <th scope="col">Mobile</th>
    </tr>
  </thead>
  <tbody>

    {data.map(

        (value,index)=>{

            return(

                <tr>
      <th scope="row">{value.patientId}</th>
      <td>{value.name}</td>
      <td>{value.age}</td>
      <td>{value.gender}</td>
      <td>{value.bloodGroup}</td>
      <td>{value.doctor}</td>
      <td>{value.room}</td>
      <td>{value.mobile}</td>
    </tr>
            )

        }
    )}
    
    
  </tbody>
</table>
    </div>
  )
}

export default ViewPatient