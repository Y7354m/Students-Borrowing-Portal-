
export enum Status {
  Pending = 'PENDING',
  Received = 'RECEIVED',
}

export interface Student {
  id: number;
  name: string;
  studentId: string;
  class: string;
  status: Status;
  signature: string | null;
  receivedDate: string | null;
  returnDate: string | null;
}