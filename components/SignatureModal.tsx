
import React, { useRef } from 'react';
import SignatureCanvas from './SignatureCanvas';
import type { SignatureCanvasRef } from './SignatureCanvas';

interface SignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (signature: string) => void;
  studentName: string;
}

const SignatureModal: React.FC<SignatureModalProps> = ({ isOpen, onClose, onSave, studentName }) => {
  const signatureRef = useRef<SignatureCanvasRef>(null);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    if (signatureRef.current) {
      const signature = signatureRef.current.getSignature();
      if (signature) {
        onSave(signature);
      } else {
        alert("Please provide a signature before saving.");
      }
    }
  };

  const handleClear = () => {
    signatureRef.current?.clear();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl m-4 max-w-lg w-full transform transition-all" >
        <div className="p-6">
          <h3 className="text-lg font-medium leading-6 text-slate-900 dark:text-white">
            Confirm Receipt for {studentName}
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Please sign in the box below to confirm you have received your device.
          </p>
          <div className="mt-4">
            <SignatureCanvas ref={signatureRef} />
          </div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 flex flex-col sm:flex-row-reverse sm:space-x-2 sm:space-x-reverse">
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mb-2 sm:mb-0"
          >
            Save Signature
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="w-full sm:w-auto inline-flex justify-center rounded-md border border-slate-300 dark:border-slate-600 shadow-sm px-4 py-2 bg-white dark:bg-slate-700 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mb-2 sm:mb-0"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex justify-center rounded-md border border-transparent px-4 py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignatureModal;
