# Student Enrollment API

## Overview

This API allows managing **students, courses, colleges, timetables, and enrollments** while ensuring **timetable clash prevention**.
It’s built using **NestJS** with **TypeORM** and **PostgreSQL**, and is documented via **Swagger**.

---

## Features

1. **Student Management**

   * Create new students
   * View all students or a single student

2. **College Management**

   * Create new colleges
   * View colleges and their courses

3. **Course Management**

   * Create courses assigned to a college
   * View course details including timetable

4. **Timetable Management (Admin)**

   * Add, update, or remove timetable slots for courses
   * Prevent overlapping slots within a course
   * Prevent clashes with enrolled students’ existing courses

5. **Enrollment**

   * Enroll a student in multiple courses
   * Check for timetable clashes across selected courses
   * Ensure all courses belong to the same college as the student

---

## API Endpoints

### **Students**

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| POST   | `/students`     | Create a new student   |
| GET    | `/students/all` | Get all students       |
| GET    | `/students/:id` | Get a specific student |

### **Colleges**

| Method | Endpoint        | Description                            |
| ------ | --------------- | -------------------------------------- |
| POST   | `/colleges`     | Create a new college                   |
| GET    | `/colleges`     | List all colleges                      |
| GET    | `/colleges/:id` | Get courses and students for a college |

### **Courses**

| Method | Endpoint       | Description                            |
| ------ | -------------- | -------------------------------------- |
| GET    | `/courses/:id` | Get course details including timetable |

### **Timetables (Admin)**

| Method | Endpoint                 | Description                         |
| ------ | ------------------------ | ----------------------------------- |
| POST   | `/admin/timetable`       | Add a timetable slot for a course   |
| PATCH  | `/admin/timetable/:id`   | Update an existing timetable slot   |
| DELETE | `/admin/timetable/:id`   | Remove a timetable slot             |
| GET    | `/timetables`            | List all timetables                 |
| GET    | `/timetables/course/:id` | Get timetable for a specific course |

### **Enrollments**

| Method | Endpoint       | Description                                                     |
| ------ | -------------- | --------------------------------------------------------------- |
| POST   | `/enrollments` | Enroll a student in multiple courses (checks timetable clashes) |

---

## Sample Requests

### Enroll Student

```http
POST /enrollments
Content-Type: application/json

{
  "studentId": 2,
  "courseIds": [1, 2]
}
```

**Response if conflict exists:**

```json
{
  "message": "Timetable clash between selected courses 1 and 2",
  "error": "Conflict",
  "statusCode": 409
}
```

---

### Add Timetable (Admin)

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

---

## Validation Rules

* **Day of week:** `0` = Sunday, `6` = Saturday
* **Time overlap prevention:**

  * No two timetable slots for the same course may overlap
  * Student cannot enroll in courses that have overlapping timetables
* **College consistency:** Student can only enroll in courses belonging to their college

---

## Setup

1. Clone the repository:

```bash
git clone <repo_url>
cd student-enrollment-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with the following variables:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=root
DB_NAME=assignment_student_enroll
```

4. Run the application:

```bash
npm run start:dev
```

5. Access Swagger documentation:

```
http://localhost:3000/api
```

---

## Tech Stack

* **Backend:** NestJS
* **ORM:** TypeORM
* **Database:** PostgreSQL
* **Validation & DTOs:** class-validator, class-transformer
* **API Docs:** Swagger

---

## Notes

* Timetable management and enrollment are separated:

  * **Admin** handles creation, update, removal of timetables.
  * **EnrollmentService** handles student course enrollment while checking timetable clashes.
* You **cannot bypass timetable clash validation**; the API will respond with `409 Conflict` if conflicts are detected.

---