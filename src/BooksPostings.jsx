import React, { Component } from 'react';
import './JobPostings.css';
import { BASEURL, callApi } from './Api';

class JobPostings extends Component {
    constructor()
    {
        super();
        this.state = {
            id: '',
            title : '',
            company : '',
            location : '',
            jobtype : '',
            salary : '',
            description : '',
            joblist: []
        };
        this.loadInputChange = this.loadInputChange.bind(this);
        this.readResponse = this.readResponse.bind(this);
        this.updateResponse = this.updateResponse.bind(this);
        this.saveResponse = this.saveResponse.bind(this);
    }
    showPopup()
    {
        jppopup.style.display = "block";
    }
    closePopup()
    {
        jppopup.style.display = "none";
        this.setState({
            id: '',
            title : '',
            company: '',
            location : '',
            jobtype : '',
            salary : '',
            description : ''
        });
    }
    saveJob()
    {
        let data = JSON.stringify(this.state);
        if(this.state.id === "")
            callApi("POST", BASEURL + "book/save", data, this.saveResponse);
        else
           callApi("PUT", BASEURL + "book/update", data, this.saveResponse);
    }
    saveResponse(response)
    {
        let data = response.split("::");
        alert(data[1]);
        this.componentDidMount();
    }
    loadInputChange(event)
    {
        this.setState({[event.target.name]: event.target.value});
    }
    componentDidMount()
    {
        callApi("GET", BASEURL + "book/read", "",this.readResponse);
    }
    readResponse(response)
    {
        if(response.includes("404::"))
        {
            alert(response.split("::")[1]);
            return;
        }

         let data = JSON.parse(response);
         this.setState({book : data});
    }
    updateData(id)
    {
        callApi("GET", BASEURL + "book/getdata/" + id, "", this.updateResponse);
    }
    updateResponse(response)
    {
        if(response.includes("404::"))
        {
            alert(response.split("::")[1]);
            return;
        }
        let data = JSON.parse(response);
        this.setState({
            id: data.id,
            title: data.title,
            company: data.company,
            location: data.location,
            jobtype: data.jobtype,
            salary: data.salary,
            description: data.description
            });
            this.showPopup();
    }
    deleteData(id)
    {
        let resp = confirm("Click Ok to confirm the deletion");

        callApi("DELETE", BASEURL + "book/delete/" + id, "", this.saveResponse);
    }
    render() {
        const {id, title, company, location, jobtype, salary, description} = this.state;
        const {joblist}=this.state;
        return (
            <div className='jpcontainer'>
                <div id="jppopup">
                    <div className='popupwindow'>
                        <div className='popupheader'>

                            <label id='PHL'>Title</label>
                            <span onClick={()=>this.closePopup()}>X</span>
                        </div>
                        <div className='popupcontent'>
                            <label>BOOK TITLE*</label>
                            <input type='text' id='T1' name='title' value={title} onChange={(e)=>this.loadInputChange(e)} />

                            <label>Author Name*</label>
                            <input type='text' id='T2' name='authorname' value={authorname} onChange={(e)=>this.loadInputChange(e)} />

                            <label>Publisher*</label>
                            <input type='text' id='T3' name='publisher' value={publisher} onChange={(e)=>this.loadInputChange(e)} />

                            <label>book Type*</label>
                            <select id='T4' name='booktype' value={booktype} onChange={(e)=>this.loadInputChange(e)} >
                                <option value=""></option>
                                <option value="1">Borrow</option>
                                <option value="2">Purchase</option>
                            </select>

                            <label>Book Price*</label>
                            <input type='text' id='T5' name='price' value={price} onChange={(e)=>this.loadInputChange(e)} />

                            <label>Book Description*</label>
                            <textarea id='T6' rows="5" name='description' value={description} onChange={(e)=>this.loadInputChange(e)} ></textarea>

                            <button onClick={()=>this.saveJob()}>Save</button>
                        </div>
                        <div className='popupfooter'></div>
                    </div>
                </div>
                <div className='header'>All Jobs</div>
                <div className='content'>
                    {joblist.map((data)=>(
                        <div className='result'>
                            <div className='div1'>
                                <label>{data.title}</label>
                                <span>{data.salary}</span>
                                <img src='/delete.png' alt='' onClick={()=>this.deleteData(data.id)}/>
                                <img src='/edit.png' alt='' onClick={()=>this.updateData(data.id)}/>

                            </div>
                            <div className='div2'>
                            {data.company} | {data.location} | {data.jobtype === "1" ? 'Borrow' : 'Purchase'}
                                </div> 
                                <div className='div3'>
                                    {data.description}
                                    </div>                       
                            </div>
                    ))}
                </div>
                <div className='footer'>
                    <button onClick={()=>this.showPopup()}>Add A New Book</button>
                </div>
            </div>
        );
    }
}

export default JobPostings;
