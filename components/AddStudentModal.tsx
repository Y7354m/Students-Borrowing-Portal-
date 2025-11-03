
import React, { useState, useEffect } from 'react';

interface RosterStudent {
  name: string;
  studentId: string;
  class: string;
}

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, studentId: string, studentClass: string) => void;
  roster: RosterStudent[];
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ isOpen, onClose, onAdd, roster }) => {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [isAutofilled, setIsAutofilled] = useState(false);

  useEffect(() => {
    if (!studentId.trim() || roster.length === 0) {
      if(isAutofilled) {
        setName('');
        setStudentClass('');
        setIsAutofilled(false);
      }
      return;
    }
    
    const studentFromRoster = roster.find(
      (s) => s.studentId.toLowerCase() === studentId.toLowerCase()
    );

    if (studentFromRoster) {
      setName(studentFromRoster.name);
      setStudentClass(studentFromRoster.class);
      setIsAutofilled(true);
    } else if (isAutofilled) {
      setName('');
      setStudentClass('');
      setIsAutofilled(false);
    }

  }, [studentId, roster, isAutofilled]);


  if (!isOpen) {
    return null;
  }

  const handleClose = () => {
    setName('');
    setStudentId('');
    setStudentClass('');
    setIsAutofilled(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !studentId.trim() || !studentClass.trim()) {
        alert('Student Name, ID, and Class cannot be empty.');
        return;
    }
    onAdd(name, studentId, studentClass);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl m-4 max-w-lg w-full transform transition-all">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h3 className="text-lg font-medium leading-6 text-slate-900 dark:text-white">
              Add New Borrowing Case
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Enter the student's ID to auto-fill their name and class from the roster.
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="student-id" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Student ID
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="student-id"
                    id="student-id"
                    className="block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-900 dark:text-slate-200"
                    placeholder="Enter Student ID to search roster"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                    aria-describedby="roster-status"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="student-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Student Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="student-name"
                    id="student-name"
                    className={`block w-full rounded-md border-slate-300 dark:border-slate-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-900 dark:text-slate-200 ${
                      isAutofilled ? 'bg-slate-100 dark:bg-slate-600 cursor-not-allowed' : 'bg-white dark:bg-slate-700'
                    }`}
                    placeholder="Auto-filled from roster"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    readOnly={isAutofilled}
                    required
                  />
                   <p className="sr-only" id="roster-status" aria-live="polite">
                    {isAutofilled ? `Student name ${name} autofilled.` : "Student name not found in roster."}
                  </p>
                </div>
              </div>
               <div>
                <label htmlFor="student-class" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Class
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="student-class"
                    id="student-class"
                    className={`block w-full rounded-md border-slate-300 dark:border-slate-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-900 dark:text-slate-200 ${
                      isAutofilled ? 'bg-slate-100 dark:bg-slate-600 cursor-not-allowed' : 'bg-white dark:bg-slate-700'
                    }`}
                    placeholder="Auto-filled from roster"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    readOnly={isAutofilled}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 flex flex-col sm:flex-row-reverse sm:space-x-2 sm:space-x-reverse">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mb-2 sm:mb-0"
            >
              Add Student
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto inline-flex justify-center rounded-md border border-transparent px-4 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;