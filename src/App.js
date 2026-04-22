import { useRef } from "react"
import imgLogo from "./logo/burnettbrucke_logo.jpg"
import './App.css';
import "./SalaryTemplate.css"
import html2canvas from 'html2canvas';
import jsPDF from "jspdf";
// import { useReactToPrint } from "react-to-print";
// import ReactToPrint from 'react-to-print';
// import { Main } from "next/document";

function App() {
  const componentRef = useRef();
  const downloadPDF=()=>{
    const input = componentRef.current;
    html2canvas(input).then((canvas)=>{
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p','mm','a4',true);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth/imgWidth,pdfHeight/imgHeight);
        const imgX = (pdfWidth-imgWidth * ratio)/2;
        const imgY = 30;
        pdf.addImage(imgData, 'PNG',imgX,imgY,imgWidth * ratio,imgHeight * ratio);
        
        pdf.save('invoice.pdf')
    })

  }

  return (
    <>
        <div>
            <div className="col-lg-8 col-sm-11 col-md-11" ref={componentRef} style={{ margin: '50px auto' }}>
            <div className="d-flex">
                <div className="logo col-lg-4 col-sm-4 col-md-4">
                <img
                    src={imgLogo}
                    alt="company-logo"
                    style={{ width: '140px', marginLeft: '100px' }}
                />
                </div>
                <div className="cmp_name col-lg-8 col-sm-8 col-md-8">
                <div>
                    <h2 style={{marginLeft:"60px"}}>Burnett Brücke Pvt. Ltd.</h2>
                    <p style={{ width: 'fit-content', textAlign: 'center' }}>
                    <span style={{ textAlign: 'center', fontSize: '18px', marginLeft: '30px' }}>
                    389-390 PU4 Scheme no.54, opposite Retina Hospital,<br />Vijay Nagar, Indore, Madhya Pradesh 452001
                    </span>
                    </p>
                </div>
                <div style={{ textAlign: 'end', marginRight: '100px' }}>
                    <span>Payslip for the Month</span>
                    <h5 contentEditable="true" style={{ fontSize: '20px' }}>October 2023</h5>
                </div>
                </div>
            </div>
            <hr style={{ border: '1px solid #04377B' }} />
            <div className="row" style={{ padding: '0px 30px' }}>
                <div className="col-lg-8 col-sm-8 col-md-8">
                <table className="emp_summary_tbl">
                    <thead>
                    <tr>
                        <th style={{ minWidth: '228px' }}>EMPLOYEE DETAILS</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td>Employee Name</td>
                        <td contentEditable="true">: Deependra Singh</td>
                    </tr>
                    <tr>
                        <td>Designation</td>
                        <td contentEditable="true">: Associate Software Developer</td>
                    </tr>
                    <tr>
                        <td>Date of Joining</td>
                        <td contentEditable="true">: 01-02-2022</td>
                    </tr>
                    <tr>
                        <td>Pay Period</td>
                        <td contentEditable="true">: October 2023</td>
                    </tr>
                    <tr>
                        <td>Pay Date</td>
                        <td contentEditable="true">: 05-11-2023</td>
                    </tr>
                    </tbody>
                </table>
                </div>
                <div className="col-lg-4 col-sm-4 col-md-4 mb-4 mt-4">
                <div style={{ border: '1px solid gray', borderRadius: '10px' }}>
                    <div className="d-flex emp_net_slry" style={{ padding: '20px 30px', backgroundColor: '#a9c2e65b' }}>
                    <div className="vl"></div>
                    <div>
                        <h2 contentEditable="true">23,935/-</h2>
                        <span>Employee Net Pay</span>
                    </div>
                    </div>
                    <hr style={{ margin: '0px' }} />
                    <div style={{ padding: '20px 30px' }}>
                    <table>
                        <tbody>
                        <tr>
                            <td style={{ paddingRight: '80px' }}>Paid Days</td>
                            <td contentEditable="true">: <span >18</span></td>
                        </tr>
                        <tr>
                            <td>LOP Days</td>
                            <td contentEditable="true">: <span >1.5</span></td>
                        </tr>
                        </tbody>
                    </table>
                    </div>
                </div>
                </div>
                <hr style={{ backgroundColor: 'white', borderTop: '3px solid rgb(94, 94, 96)', height: '3px', width: '100%' }} />
                <div>
                <table className="Bank_Ac_tbl">
                    <tbody>
                    <tr>
                        <td >Bank Account No</td>
                        <td contentEditable="true">: 50100492103961</td>
                        <td>PAN</td>
                        <td contentEditable="true">: AVHPN0362J</td>
                    </tr>
                    </tbody>
                </table>
                </div>
            </div>
            <div className="row mt-4" style={{ display:'flex',justifyContent:'center', border: '5px solid rgba(185, 182, 182, 0.75)', margin: '0px 30px' }}>
                <div className="col-lg-6 col-sm-6 col-md-6" style={{ borderRight: '1px solid black', paddingRight: '0px', }}>
                    <div className="" style={{ display:'flex', justifyContent:'center'}}>
                <table className="earning_amt_tbl" style={{}} >
                    <thead>
                    <tr style={{ backgroundColor: 'white', borderBottom: '1px solid rgb(94, 94, 96) ', height: '3px', width: '100%',}}>
                        <th>EARNINGS</th>
                        <th>AMOUNT</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td>Basic</td>
                        <td contentEditable="true">14,370</td>
                    </tr>
                    <tr>
                        <td>House Rent Allowance</td>
                        <td contentEditable="true">9,500</td>
                    </tr>
                    <tr>
                        <td>Convince Allowance</td>
                        <td contentEditable="true">880</td>
                    </tr>
                    <tr>
                        <td>Medical Allowance</td>
                        <td contentEditable="true">1,250</td>
                    </tr>
                    </tbody>
                </table>
                </div>
                <hr className="hrTag" style={{height:"2px"}}  />  
                {/* <div style={{ paddingBottom: '10px' }}>
                    <table className="Gross_ern_tbl">
                    <tbody>
                        <tr>
                        <th>Gross Earnings</th>
                        <th contentEditable="true" style={{ padding: '0px 40px' }}>26000</th>
                        </tr>
                    </tbody>
                    </table>
                </div> */}
                <div  style={{display:"flex", justifyContent:'center'}}>
                <table className="Gross_ern_tbl">
                <tbody>
                        <tr>
                        <th  style={{paddingBottom:'6px'}}>Gross  Earnings</th>
                        <th contentEditable="true" >2065</th>
                        </tr>
                    </tbody>
                    </table>
                </div>
                </div>
                <div className="col-lg-6 col-sm-6 col-md-6" style={{ }}>
                <div style={{ display:'flex', justifyContent:'center'}}>
                    <table className="earning_amt_tbl">
                    <thead>
                        <tr style={{ backgroundColor: 'white', borderBottom: '1px solid rgb(94, 94, 96)', height: '3px', width: '100%' }}>
                        <th>DEDUCTIONS</th>
                        <th>AMOUNT</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                        <td>Professional Tax</td>
                        <td contentEditable="true" >208</td>
                        </tr>
                        <tr>
                        <td>Loss of Pay</td>
                        <td contentEditable="true" >1857</td>
                        </tr>
                    </tbody>
                    </table>
                </div>
                <hr className="hrTaga" style={{height:"2px"}} />
                <div style={{ display:'flex', justifyContent:'center'}}>
                    <table>
                    <tbody>
                        <tr>
                        <th style={{ padding: '0px' }}>Total Deductions</th>
                        <th contentEditable="true" style={{ padding: '0px 70px' }}>2065</th>
                        </tr>
                    </tbody>
                    </table>
                </div>
                </div>
            </div>
            <div className="row mt-5" style={{ border: '1px solid grey', borderRadius: '10px', margin: '0px 30px' }}>
                <div className="col-lg-10 col-sm-10 col-md-10" style={{ padding: '10px 15px' }}>
                <h5>TOTAL NET PAYABLE</h5>
                <span>Gross Earnings - Total Deductions</span>
                </div>
                <div className="col-lg-2 col-sm-2 col-md-2 d-flex align-items-center justify-content-center salaryStyle">
                <h5 contentEditable="true" style={{ fontSize: '20px', fontWeight: '700' }}>23,935/-</h5>
                </div>
            </div>
            <hr className="mt-5" style={{ margin: '0px 30px', backgroundColor: 'white', borderBottom: '3px solid rgb(94, 94, 96)', height: '3px' }} />
            </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", margin: "50px 0px" }}>
          <button style={{ padding: "0px 10px", backgroundColor: "#243572", color: "white", border: "none" }} >Back</button>
          {/* <ReactToPrint trigger={() => <button style={{ padding: "10px 10px", backgroundColor: "#243572", color: "white", border: "none" }} onClick={downloadPDF}>   Download PDF</button>} content={() => componentRef.current} /> */}
          <button  onClick={downloadPDF}>Download PDF</button>
        </div>
    </>
  );
}

export default App;
