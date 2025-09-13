import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Class.css';

function Class() {
  const navigate = useNavigate();
  const location = useLocation();
  const { classId } = useParams();
  const studentClass = decodeURIComponent(classId);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [change, setChange] = useState({
    id: "",
    idNum: 0
  })

  useEffect(() => {
    fetchStudents();
  }, [studentClass]);

  const fetchStudents = async () => {
    console.log(`Class: ${studentClass}`)
    try {
      const response = await fetch(`http://localhost:3000/students/${studentClass}`);
      const data = await response.json();
      
      console.log(data)

      setStudents(data);
      setFilteredStudents(data);

      console.log(students)
    } catch (error) {
      showNotification('Error loading students', error);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ ...notification, show: false }), 3000);
  };

  const handleSearch = (e) => {
    const termRec = e.target.value.toLowerCase();
    const term = termRec.replace("/", "-");
    setSearchTerm(term);
    
    if (!term) {
      setFilteredStudents(students);
      return;
    }

    const results = students.filter(student => 
      student.reg.toLowerCase().includes(term) ||
      student.first_name.toLowerCase().includes(term) ||
      student.last_name.toLowerCase().includes(term)
    );
    
    setFilteredStudents(results);
  };

  const markPresent = async (regNumber) => {

    setChange({
      id: regNumber,
      idNum: 1
    })

    if (loading) return;
    
    setLoading(true);
    
    // Clean the registration number
    let cleanRegNumber = '';
    for(let i = 0; i < regNumber.length; i++) {
      cleanRegNumber += regNumber.charAt(i) === '/' ? '-' : regNumber.charAt(i);
    }
    
    try {
      const response = await fetch(`http://localhost:3000/students/${cleanRegNumber}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attended: 1 })  // Changed to 1 to match your backend
      });

     navigate('/rep')

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error details:', errorData);
        throw new Error('Update failed');
      }

      // Optimistic UI update
      const updatedStudents = students.map(s => 
        s.reg === regNumber ? { ...s, attended: 1 } : s
      );
      
      setStudents(updatedStudents);
      setFilteredStudents(updatedStudents);
      showNotification('Attendance marked!', 'success');
      
    } catch (error) {
      console.error('Full error:', error);
      showNotification('Failed to mark attendance', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="attendance-app">
      <Navbar className = "navigation"></Navbar>
      {/* Header */}
      <header className="app-header">
        <h1>{`${studentClass} Attendance`}</h1>
        <div className="header-actions">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <i className="fas fa-search"></i>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification.show && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Main Content */}
      <main className="app-content">
        {filteredStudents.length > 0 ? (
          <div className="students-grid">
            {filteredStudents.map(student => (
              <div key={student.reg} className="student-card">
                <div className="student-avatar">
                  {student.first_name.charAt(0)}{student.last_name.charAt(0)}
                </div>
                
                <div className="student-info">
                  <h3>{student.first_name} {student.last_name}</h3>
                  <p className="reg-number">{student.reg}</p>
                </div>
                
                <div className="student-status">
                  <span className={`status ${student.attended || (change.id === student.reg && change.idNum == 1)? 'present' : 'absent'}`}>
                    {student.attended || (change.id === student.reg && change.idNum == 1) ? 'Present' : 'Absent'}
                  </span>
                </div>
                
                <button
                  onClick={() => markPresent(student.reg)}
                  disabled={student.attended || loading}
                  className={`action-btn ${student.attended ? 'marked' : ''}`}
                >
                  {student.attended ? (
                    <><i className="fas fa-check"></i> Marked</>
                  ) : (
                    <><i className="fas fa-user-check"></i> Present</>
                  )}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="fas fa-user-graduate"></i>
            <p>No students found</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Class;