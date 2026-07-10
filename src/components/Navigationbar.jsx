import React from 'react'
import { Link } from 'react-router-dom'

const Navigationbar = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Hospital App</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
                            <Link className="nav-link active" aria-current="page" to="/">Register Patient</Link>
                            <Link className="nav-link" to="/search">Search Patient</Link>
                            <Link className="nav-link" to="/delete">Discharge Patient</Link>
                            <Link className="nav-link" to="/view">View Patient</Link>
                            <Link className="nav-link disabled" aria-disabled="true">Disabled</Link>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navigationbar