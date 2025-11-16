# Student Enrollment API

## Overview

This API allows management of **students, colleges, courses, timetables, and enrollments**, ensuring timetable clash detection and proper college-course relationships.
Built with **NestJS**, **TypeORM**, and **PostgreSQL**, with **Swagger** for API documentation.

---

## Features

1. **Student Management**

   * Create students
   * Retrieve all students or a specific student by ID

2. **College Management**

   * Create colleges
   * List colleges
   * Retrieve courses by college

3. **Course Management**

   * Create courses
   * Get course details by ID
   * Get timetables for a course

4. **Timetable Management (Admin)**

   * Add, update, remove timetable slots
   * Prevent overlapping slots for the same course
   * Prevent clashes with enrolled students

5. **Enrollment**

   * Enroll a student in multiple courses
   * Validate timetable clashes across selected and already enrolled courses
   * Ensure courses belong to the same college as the student

---

## API Endpoints

### **Students**

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| POST   | `/students`     | Create a new student   |
| GET    | `/students/all` | Get all students       |
| GET    | `/students/:id` | Get a specific student |

### **Colleges**

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| POST   | `/colleges`     | Create a new college      |
| GET    | `/colleges`     | List all colleges         |
| GET    | `/colleges/:id` | Get courses by college ID |

### **Courses**

| Method | Endpoint                 | Description                          |
| ------ | ------------------------ | ------------------------------------ |
| POST   | `/courses`               | Create a new course                  |
| GET    | `/courses/:id`           | Get course by ID                     |
| GET    | `/courses/:id/timetable` | Get all timetable slots for a course |

### **Timetables**

| Method | Endpoint                 | Description                        |
| ------ | ------------------------ | ---------------------------------- |
| GET    | `/timetables`            | Get all timetables                 |
| GET    | `/timetables/course/:id` | Get timetable entries for a course |

### **Admin (Timetable Management)**

| Method | Endpoint               | Description                       |
| ------ | ---------------------- | --------------------------------- |
| POST   | `/admin/timetable`     | Add a timetable slot for a course |
| PATCH  | `/admin/timetable/:id` | Update a timetable slot           |
| DELETE | `/admin/timetable/:id` | Remove a timetable slot           |

### **Enrollments**

| Method | Endpoint       | Description                          |
| ------ | -------------- | ------------------------------------ |
| POST   | `/enrollments` | Enroll a student in multiple courses |

---

## Example Requests

### **Enroll a Student**

```http
POST /enrollments
Content-Type: application/json

{
  "studentId": 2,
  "courseIds": [1, 2]
}
```

**Possible Response:**

```json
{
  "message": "Timetable clash between selected courses 1 and 2",
  "error": "Conflict",
  "statusCode": 409
}
```

### **Add a Timetable Slot (Admin)**

```http
POST /admin/timetable
Content-Type: application/json

{
  "courseId": 1,
  "day": 1,
  "start": "09:00:00",
  "end": "10:00:00"
}
```

**Response:**

```json
{
  "id": 1,
  "courseId": 1,
  "dayOfWeek": 1,
  "startTime": "09:00:00",
  "endTime": "10:00:00"
}
```

### **Get Course Timetable**

```http
GET /courses/1/timetable
```

---

## Validation Rules

* **Day of Week:** 0 = Sunday, 6 = Saturday
* **Timetable Overlap:**

  * No overlapping slots within the same course
  * No overlapping slots with already enrolled courses
* **College Check:** Students can only enroll in courses from their college

---

## Setup Instructions

1. **Clone the repository:**

```bash
git clone <repo_url>
cd student-enrollment-api
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create `.env` file:**

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=root
DB_NAME=student_enrollment
```

4. **Run the application:**

```bash
npm run start:dev
```

5. **Swagger Documentation:**

```
http://localhost:3000/api
```

---

## Tech Stack

* **Backend:** NestJS
* **ORM:** TypeORM
* **Database:** PostgreSQL
* **Validation:** class-validator, class-transformer
* **Documentation:** Swagger

---

## Notes

* Admin handles **timetable management**, while **EnrollmentService** handles student enrollment and clash detection.
* API ensures **no timetable conflicts**, enforcing college-course consistency.

---

