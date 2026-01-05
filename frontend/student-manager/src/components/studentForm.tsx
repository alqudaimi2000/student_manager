import type { Student } from '../types/Student';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { addStudent } from '../api/students';
export default function StudentForm({ onAddStudent }: { onAddStudent: (student: Student) => void }) {
    const [name, setName] = useState('');
    const [age, setAge] = useState<number | ''>('');
    const [studentClass, setStudentClass] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() === '' || age === '' || studentClass.trim() === '' || email.trim() === '') {
            return console.error('All fields are required.' , alert('All fields are required.'));
        }
        const newStudent: Student = {
            id: Date.now(),
            name,
            age: typeof age === 'number' ? age : 0,
            class: studentClass,
            email
        };
        addStudent(newStudent).then((savedStudent) => {
            onAddStudent(savedStudent);
        }).catch((error) => {
            console.error('Error adding student:', alert(error));
        });
        // onAddStudent(newStudent);
        setName('');
        setAge('');
        setStudentClass('');
        setEmail('');
    }
    return (
        <Box
            component="form"    
            sx={{
                '& .MuiTextField-root': { m: 1, width: '40ch' ,display: 'flex' ,flexDirection: 'column' ,marginTop: 3 },
            }}      

            noValidate
            autoComplete="off"
            onSubmit={handleSubmit}
        >
            <div>
                <TextField
                    required    
                    id="name"
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />  
                <TextField
                    required
                    id="age"
                    label="Age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value ? parseInt(e.target.value) : '')}
                />
                <TextField
                    required
                    id="class"
                    label="Class"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                />
                <TextField      

                    required
                    id="email"
                    label="Email"   
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            
                <Stack direction="row" spacing={2} sx={{ marginTop: 2, marginLeft: 11 }}>
                    <Button variant="contained" type="submit">Add Student</Button>
                </Stack>
            </div>
        </Box>
    );
}   