import { useState } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function PaymentForm() {
    const [formData, setFormData] = useState({
        customerName: "",
        amount: "",
        currency: "",
        provider: "",
        payeeAccount: "",
        swiftCode: ""
    })

    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const sanitizeInput = (input) => {
        return input
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    }

    const validatePayment = () => {
        const patterns = {
            customerName: /^[a-zA-Z\s]{2,50}$/,
            amount: /^\d+(\.\d{1,2})?$/,
            currency: /^[A-Z]{3}$/,
            provider: /^[a-zA-Z0-9\s]{2,50}$/,
            payeeAccount: /^\d{8,20}$/,
            swiftCode: /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/
        };

        if (!patterns.customerName.test(formData.customerName)) {
            alert('Invalid customer name. Only letters and spaces (2-50 chars).');
            return false;
        }
        if (!patterns.amount.test(formData.amount)) {
            alert('Invalid amount. Must be a positive number.');
            return false;
        }
        if (!patterns.currency.test(formData.currency)) {
            alert('Invalid currency. Must be 3 uppercase letters e.g. USD.');
            return false;
        }
        if (!patterns.provider.test(formData.provider)) {
            alert('Invalid provider name.');
            return false;
        }
        if (!patterns.payeeAccount.test(formData.payeeAccount)) {
            alert('Invalid account number. Must be 8-20 digits.');
            return false;
        }
        if (!patterns.swiftCode.test(formData.swiftCode)) {
            alert('Invalid SWIFT code e.g. ABCDZA21.');
            return false;
        }
        return true;
    }

    const handleSubmit = async () => {
        if (!validatePayment()) return;
        try {
            const sanitizedData = {
                customerName: sanitizeInput(formData.customerName),
                amount: formData.amount,
                currency: sanitizeInput(formData.currency),
                provider: sanitizeInput(formData.provider),
                payeeAccount: sanitizeInput(formData.payeeAccount),
                swiftCode: sanitizeInput(formData.swiftCode)
            }
            await api.post('/Payments', sanitizedData)
            alert('Payment submitted successfully')
            navigate('/employee')
        } catch (error) {
            alert('Payment submission failed')
        }
    }

    return (
        <div>
            <h2>International Payment</h2>
            <input name="customerName" placeholder="Customer Name" onChange={handleChange} /><br/>
            <input name="amount" placeholder="Amount" onChange={handleChange} /><br/>
            <input name="currency" placeholder="Currency (e.g. USD)" onChange={handleChange} /><br/>
            <input name="provider" placeholder="Provider" onChange={handleChange} /><br/>
            <input name="payeeAccount" placeholder="Account Number" onChange={handleChange} /><br/>
            <input name="swiftCode" placeholder="SWIFT Code" onChange={handleChange} /><br/>
            <br></br>
            <button className="submit-btn" onClick={handleSubmit}>
  Submit 
</button>
        </div>
    )
}

export default PaymentForm