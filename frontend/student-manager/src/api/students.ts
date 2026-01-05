import type { Student } from "../types/Student";



export const fetchStudents = async () => {
    try {
    const response = await fetch('http://localhost:3000/students');
   
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
    } catch (error) {
        throw new Error('Failed to fetch students');
    }   
}

export const addStudent = async (student: Student) => {

    try {
    const response = await fetch('http://localhost:3000/students', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(student),
    });
    if (!response.ok) {
        throw new Error('Failed to add student');
    }
    return response.json();
    } catch (error) {
        throw new Error('Failed to add student');
    }
}