import React from 'react'
import Navigationbar from './Navigationbar'

const RegPatient = () => {
  return (
    <div>
        <Navigationbar/>
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row">

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Patient ID</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Full Name</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Age</label>
                <input type="number" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Gender</label>
                <input type="radio" name="" id="" />Female<br></br>
                <input type="radio" name="" id="" />Male
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Blood Group</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Mobile No</label>
                <input type="number" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Email Address</label>
                <input type="email" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Disease</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Doctor Assigned</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Admission Date</label>
                <input type="date" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Room Number</label>
                <input type="number" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" class="form-label">Patient ID</label>
                <input type="text" class="form-control" />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-success">SUBMIT</button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegPatient