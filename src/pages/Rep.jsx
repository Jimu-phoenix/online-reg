import { useState } from 'react';
import '../App.css';
import Initialize from './Initialize';
import Navbar from '../components/Navbar';

function Rep() {
    const [register, setRegister] = useState([]);
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });

    const showNotification = (message, type) => {
        setNotification({ show: true, message, type });
        setTimeout(() => setNotification({ ...notification, show: false }), 3000);
    };

    const fetchRegister = async () => {
        try {
            const response = await fetch("http://localhost:3000/students");
            const data = await response.json();
            setRegister(data);
            return data;
        } catch(error) {
            console.log("Error Getting Students");
            throw error;
        }
    };

    const convertToCSV = (data) => {
        // CSV headers
        const headers = ['Registration Number', 'First Name', 'Last Name', 'Attendance Status'];
        
        // Convert each student record to CSV row
        const rows = data.map(student => [
            student.reg,
            student.first_name,
            student.last_name,
            student.attended ? 'Present' : 'Absent'
        ]);

        // Combine headers and rows
        return [headers, ...rows]
            .map(row => row.join(','))
            .join('\n');
    };

    const submitReg = async () => {
        setLoading(true);
        try {
            // Fetch latest data
            const currentRegister = await fetchRegister();
            
            // Convert to CSV
            const csvContent = convertToCSV(currentRegister);
            
            // Get current date in YYYY-MM-DD format
            const today = new Date().toISOString().split('T')[0];
            
            // Create Blob and download link
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            // Set up download
            link.setAttribute('href', url);
            link.setAttribute('download', `class_register_${today}.csv`);
            document.body.appendChild(link);
            
            // Trigger download
            link.click();
            
            // Clean up
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            showNotification('Register downloaded successfully!', 'success');
        } catch (error) {
            console.error('Error creating register:', error);
            showNotification('Failed to create register', 'error');
        } finally {
            setLoading(false);
        }
    };


    return (
        <section>
            <Navbar></Navbar>
            <Initialize />
            {notification.show && (
                <div className={`notification ${notification.type}`}>
                    {notification.message}
                </div>
            )}
            <button 
                onClick={submitReg} 
                disabled={loading}
                className={loading ? 'loading' : ''}
            >
                {loading ? 'Preparing Download...' : 'Download Register'}
            </button>
        </section>
    )
}

export default Rep;