
import React, { useState, useCallback, useRef } from 'react';
import { Student, Status } from './types';
import StudentList from './components/StudentList';
import SignatureModal from './components/SignatureModal';
import AddStudentModal from './components/AddStudentModal';
import PlusIcon from './components/icons/PlusIcon';
import UploadIcon from './components/icons/UploadIcon';

const MOCK_STUDENTS: Student[] = [
  { id: 1, name: 'Alice Johnson', studentId: 'S12345', class: 'Grade 5A', status: Status.Pending, signature: null, receivedDate: null, returnDate: null },
  { id: 2, name: 'Bob Williams', studentId: 'S67890', class: 'Grade 5B', status: Status.Pending, signature: null, receivedDate: null, returnDate: null },
  { id: 3, name: 'Charlie Brown', studentId: 'S13579', class: 'Grade 5A', status: Status.Received, signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', receivedDate: '2023-10-26', returnDate: '2024-06-15' },
  { id: 4, name: 'Diana Miller', studentId: 'S24680', class: 'Grade 6C', status: Status.Pending, signature: null, receivedDate: null, returnDate: null },
  { id: 5, name: 'Ethan Davis', studentId: 'S97531', class: 'Grade 6A', status: Status.Pending, signature: null, receivedDate: null, returnDate: null },
  { id: 6, name: 'Fiona Garcia', studentId: 'S86420', class: 'Grade 6B', status: Status.Received, signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', receivedDate: '2023-10-25', returnDate: null },
];

interface RosterStudent {
  name: string;
  studentId: string;
  class: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);
  const [roster, setRoster] = useState<RosterStudent[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenModal = useCallback((student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedStudent(null);
    setIsModalOpen(false);
  }, []);

  const handleSaveSignature = useCallback((signature: string) => {
    if (selectedStudent) {
      setStudents(prevStudents =>
        prevStudents.map(student =>
          student.id === selectedStudent.id
            ? {
                ...student,
                status: Status.Received,
                signature,
                receivedDate: new Date().toISOString().split('T')[0],
              }
            : student
        )
      );
      handleCloseModal();
    }
  }, [selectedStudent, handleCloseModal]);

  const handleOpenAddStudentModal = useCallback(() => {
    setIsAddStudentModalOpen(true);
  }, []);

  const handleCloseAddStudentModal = useCallback(() => {
    setIsAddStudentModalOpen(false);
  }, []);

  const handleAddStudent = useCallback((name: string, studentId: string, studentClass: string) => {
    if (students.some(s => s.studentId.toLowerCase() === studentId.toLowerCase())) {
        alert(`A borrowing case for Student ID ${studentId} already exists.`);
        return;
    }
    
    const newStudent: Student = {
      id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
      name,
      studentId,
      class: studentClass,
      status: Status.Pending,
      signature: null,
      receivedDate: null,
      returnDate: null,
    };
    setStudents(prevStudents => [...prevStudents, newStudent]);
    handleCloseAddStudentModal();
  }, [students, handleCloseAddStudentModal]);

  const handleRosterUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      try {
        const parsedRoster = parseCSV(text);
        setRoster(parsedRoster);
        alert(`${parsedRoster.length} students loaded from the roster successfully.`);
      } catch (error) {
        alert(`Error parsing file: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };
  
  const parseCSV = (csvText: string): RosterStudent[] => {
      const lines = csvText.trim().split(/\r?\n/);
      if (lines.length < 2) {
          throw new Error("CSV file must have a header row and at least one data row.");
      }
      const header = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      const idIndex = header.findIndex(h => h.includes('id'));
      const nameIndex = header.findIndex(h => h.includes('name'));
      const classIndex = header.findIndex(h => h.includes('class'));

      if (idIndex === -1 || nameIndex === -1 || classIndex === -1) {
          throw new Error('CSV file must contain columns with "ID", "Name", and "Class" in the header.');
      }

      return lines.slice(1).map(line => {
          const values = line.split(',');
          const studentId = values[idIndex]?.trim();
          const name = values[nameIndex]?.trim();
          const studentClass = values[classIndex]?.trim();
          if (studentId && name && studentClass) {
              return { studentId, name, class: studentClass };
          }
          return null;
      }).filter((s): s is RosterStudent => s !== null);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200">
      <header className="bg-white dark:bg-slate-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Students Borrowing Portal
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Student Device Distribution and Signature Confirmation
          </p>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row justify-end sm:items-center gap-4 mb-4">
           <div className="text-right">
              <button
                onClick={triggerFileUpload}
                className="inline-flex items-center px-4 py-2 border border-slate-300 dark:border-slate-600 text-sm font-medium rounded-md shadow-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-colors"
                aria-label="Import student roster from a CSV file"
              >
                <UploadIcon className="w-5 h-5 mr-2 -ml-1" />
                Import Roster
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleRosterUpload}
                accept=".csv"
                className="hidden"
                aria-hidden="true"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1" id="roster-upload-description">
                Upload a .csv file with ID, Name, and Class.
              </p>
            </div>
          <button
            onClick={handleOpenAddStudentModal}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-colors"
          >
            <PlusIcon className="w-5 h-5 mr-2 -ml-1" />
            New Borrowing Case
          </button>
        </div>
        <StudentList students={students} onSign={handleOpenModal} />
      </main>

      {isModalOpen && selectedStudent && (
        <SignatureModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveSignature}
          studentName={selectedStudent.name}
        />
      )}

      {isAddStudentModalOpen && (
        <AddStudentModal
          isOpen={isAddStudentModalOpen}
          onClose={handleCloseAddStudentModal}
          onAdd={handleAddStudent}
          roster={roster}
        />
      )}
    </div>
  );
}

export default App;