import React,{useEffect,useState} from "react";
import api from "../services/api";
import "../styles/Dashboard.css";
import Navbar from "../components/Navbar";
import { useNavigate } from 'react-router-dom'


function EmployeeDashboard()
{
    const [payments, setPayments]=useState([]);

    
   
        const fetchPayments = async () => {
            try {
                const response = await api.get('/Payments/pending')
                setPayments(response.data)
            }catch (error) {
                console.error('Error fetching payments:', error);
            }
        }
        useEffect(() => {
             fetchPayments();
       
    }, []);

    const verify = async(id)=>{
        try{
             await api.put(
            `Payments/verify/${id}`
        );

        alert("Payment Verified");

        fetchPayments();
        } catch (error) {
            console.error('Error verifying payment:', error);
        }
       
    };

    const navigate = useNavigate()

    const submitSwift = async(id)=>{
        await api.post(
            'Payments/submit-to-swift/${id}'
        );

        alert("Sent to SWIFT");

        loadPayments();
    };

    return (
        <div className="dashboard">

            <Navbar/>
            <h1>
                International Payments Portal
            </h1>

            

            <table>

                <thead>
                    <tr>
                        <th>
                            Customer
                        </th>

                        <th>
                            Amount
                        </th>
                        <th>
                            Currency
                        </th>
                        <th>
                            SWIFT
                        </th>
                        <th>
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                {payments.length === 0 ? (
                    <tr> <td colSpan="5">No payments found</td></tr>

                ) : (
                    payments.map((payment) => (
                        <tr key={payment.id}>
                        <td>{payment.customerName}</td>
                        <td>{payment.amount}</td>
                        <td>{payment.currency}</td>
                        <td>{payment.swiftCode}</td>
                        <td>
                            <button className="verify-btn" onClick={() => {console.log('Payment object:',payment); verify(payment.id);}}>verify</button>
                        </td>
                    </tr>

                    ))
                    
                
                )}
    
                </tbody>
            </table>
            <br></br>
            <button onClick={() => navigate('/payment')} className="new-payment-btn">
  New Payment
</button>
        </div>
    );

}


export default EmployeeDashboard