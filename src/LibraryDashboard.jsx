import React, { Component } from 'react'
import './LibraryDashboard.css';
import { BASEURL, callApi, getSession, setSession } from './Api'; 
import MenuBar from './MenuBar'; 



export default class extends Component {
  constructor(props) {
    super(props);
    this.state = {fullname: '', };
    this.showFullName = this.showFullName.bind(this);
  }

  componenetDidMount()
   {


    let csr = getSession("csrid");
    if(csr==="")
     this.logout();
    let data = JSON.stringify({csrid: csr});
    callApi("POST", BASEURL +"users/getfullname", data, this.showFullName);


   

  }


  showFullName(response)
  {
        let data = response.split("::");
        if(data[0] === "200")
            this.setState({fullname: data[1]});
        else
        this.logout();
  }
 
  logout()
  {
    setSession("csrid", "",-1);
    window.location.replace("/");  
  }

     loadComponent(mid)
    {
        let Components = {
            "1" : <MyProfile/>,
            "2" : <BookSearch/>,
            "3" : <BookList/>
        };
        this.setState({activeComponent: Components[mid]});


      }


  render() {
        const {fullname, activeComponent} = this.state;
    return (


      <div className='librarydashboard'>

        <div className="header">
          <img className='logo' src='/books.jpg' alt='logo' />
          <div className="logoText">Library <span>Management System</span></div>
          <img className='logout' onClick={()=>this.logout()}  src='/logout1.png' alt='user' />
          
         <label className='fullname'>{fullname}</label>
        </div>


           <div className='menu'>
                    <MenuBar onMenuClick={this.loadComponent} />

         

        </div>
                <div className='outlet'>{activeComponent}</div>

                
            </div>

    
    );
  }
}
