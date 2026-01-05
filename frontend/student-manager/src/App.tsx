
import React from 'react'
import type { Student } from './types/Student'
import StudentList from './components/studentList'
import StudentForm from './components/studentForm'
import Box from '@mui/material/Box';
import Item from '@mui/material/Box';
import { fetchStudents } from './api/students';
function App() {
    // const students: Student[] = [
    //   { id: 1, name: "Alice", age: 20, grade: "A", email: "alice@example.com" },
    //   { id: 2, name: "Bob", age: 22, grade: "B", email: "bob@example.com" },
    //   { id: 3, name: "Sally", age: 21, grade: "A", email: "charlie@example.com" }
    // ];

    const [studentsList, setStudentsList] = React.useState<Student[]>([]);

    React.useEffect(() => {
      fetchStudents().then(data => setStudentsList(data))
      .catch(error => console.error('Error fetching students:', alert(error)));
    }, []);

    const addStudent = (student: Student) => {
      setStudentsList(prev=>[...prev, student]);
    }
    


  return (
  

    <>
      <div>
        
        <h1>Student Manager</h1>
        <StudentList students={studentsList} />
        <Box sx={{ display: 'flex', gap: 2 ,marginTop: 10}}>
        <Item />
        <Item />
      </Box>
        <StudentForm onAddStudent={addStudent} />
      </div>
      
    </>
  )
}

export default App
