import React from 'react'
import Navigationbar from './Navigationbar'

const SearchPatient = () => {
  return (
    <div>
        <Navigationbar/>
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <label htmlFor="" class="form-label">Patient ID</label>
                    <input type="text" class="form-control"/>

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <button className="btn btn-secondary">Search</button>
                </div>
            </div>

        </div>
    </div>
</div>


    </div>
  )
}

export default SearchPatient