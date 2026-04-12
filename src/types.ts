/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Workshop {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  instructor: string;
  capacity: number;
  booked: number;
  category: 'Python' | 'Web' | 'Data Science' | 'IoT' | 'Other';
  image: string;
}

export interface Booking {
  id: string;
  workshopId: string;
  studentName: string;
  studentEmail: string;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}
