/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Workshop } from './types';

export const WORKSHOPS: Workshop[] = [
  {
    id: '1',
    title: 'Python for Data Science',
    description: 'Learn the fundamentals of Python and its application in data science. We will cover NumPy, Pandas, and Matplotlib.',
    date: '2026-05-15',
    time: '10:00 AM - 1:00 PM',
    location: 'Online (Zoom)',
    instructor: 'Dr. Sarah Johnson',
    capacity: 50,
    booked: 32,
    category: 'Data Science',
    image: 'https://picsum.photos/seed/python-ds/800/600',
  },
  {
    id: '2',
    title: 'Modern Web Development with React',
    description: 'Build responsive and interactive web applications using React and Tailwind CSS. Perfect for beginners.',
    date: '2026-05-20',
    time: '2:00 PM - 5:00 PM',
    location: 'IIT Bombay, LH 101',
    instructor: 'Prof. Amit Kumar',
    capacity: 30,
    booked: 28,
    category: 'Web',
    image: 'https://picsum.photos/seed/react-web/800/600',
  },
  {
    id: '3',
    title: 'Introduction to IoT with Arduino',
    description: 'Get hands-on experience with IoT devices. Learn how to connect sensors and actuators to the cloud.',
    date: '2026-06-05',
    time: '9:00 AM - 12:00 PM',
    location: 'FOSSEE Lab, Powai',
    instructor: 'Rajesh Sharma',
    capacity: 20,
    booked: 15,
    category: 'IoT',
    image: 'https://picsum.photos/seed/iot-arduino/800/600',
  },
  {
    id: '4',
    title: 'Advanced Python Programming',
    description: 'Deep dive into advanced Python concepts like decorators, generators, and asynchronous programming.',
    date: '2026-06-12',
    time: '11:00 AM - 2:00 PM',
    location: 'Online (Google Meet)',
    instructor: 'Dr. Sarah Johnson',
    capacity: 40,
    booked: 10,
    category: 'Python',
    image: 'https://picsum.photos/seed/python-adv/800/600',
  },
];

export const CATEGORIES = ['All', 'Python', 'Web', 'Data Science', 'IoT', 'Other'] as const;
