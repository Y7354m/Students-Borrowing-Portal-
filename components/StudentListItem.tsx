
import React from 'react';
import { Student, Status } from '../types';
import CheckIcon from './icons/CheckIcon';
import PencilIcon from './icons/PencilIcon';

interface StudentListItemProps {
  student: Student;
  onSign: (student: Student) => void;
}

const StudentListItem: React.FC<StudentListItemProps> = ({ student, onSign }) => {
  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-slate-900 dark:text-white">{student.name}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-500 dark:text-slate-400">{student.studentId}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-500 dark:text-slate-400">{student.class}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        {student.status === Status.Received ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <CheckIcon className="w-4 h-4 mr-1.5" />
            Received
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            Pending
          </span>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-500 dark:text-slate-400">{student.returnDate || 'Not Returned'}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        {student.status === Status.Received && student.signature ? (
          <div className="flex items-center space-x-4">
            <img 
              src={student.signature} 
              alt="Signature" 
              className="h-8 w-20 bg-slate-200 dark:bg-slate-600 rounded border border-slate-300 dark:border-slate-500 object-contain p-1"
            />
            <span className="text-slate-500 dark:text-slate-400">{student.receivedDate}</span>
          </div>
        ) : (
          <button
            onClick={() => onSign(student)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900 transition-colors"
          >
            <PencilIcon className="w-4 h-4 mr-2" />
            Sign to Confirm
          </button>
        )}
      </td>
    </tr>
  );
};

export default StudentListItem;