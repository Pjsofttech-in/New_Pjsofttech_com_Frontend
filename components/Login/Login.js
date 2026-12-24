"use client";
import React from 'react'
import Link from 'next/link';
import './Login.css';

const Login = () => {
    return(

        <>
<section className="section-cta cta-add-to-cart cta-invert">
  <div className="cta-container">

  <div className="cta-btn-content">
      <Link className="cta-btn" href="/employee-management-system">
         Show
      </Link>
    </div>

    <div className="cta-desc-content">
      &nbsp; &nbsp; &nbsp;
      <h1 className="cta-title">
        Try This System <br />
        "Employee Management System"
      </h1>
    </div>
    
  </div>
</section>

        
        </>

    );
}

export default Login;

