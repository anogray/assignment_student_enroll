import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCollegeStudentCourseSchema1731649000000 implements MigrationInterface {
  name = 'CreateCollegeStudentCourseSchema1731649000000';

  public async up(queryRunner: QueryRunner): Promise<void> {

    // COLLEGES
    await queryRunner.query(`
      CREATE TABLE colleges (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      );
    `);

    // STUDENTS
    await queryRunner.query(`
      CREATE TABLE students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        college_id INT NOT NULL,
        CONSTRAINT fk_student_college
          FOREIGN KEY (college_id)
          REFERENCES colleges(id)
          ON DELETE CASCADE
      );
    `);

    await queryRunner.query(`
      CREATE INDEX idx_students_college ON students(college_id);
    `);

    // COURSES
    await queryRunner.query(`
      CREATE TABLE courses (
        id SERIAL PRIMARY KEY,
        code VARCHAR(50) NOT NULL,
        name VARCHAR(255),
        college_id INT NOT NULL,
        CONSTRAINT fk_course_college
          FOREIGN KEY (college_id)
          REFERENCES colleges(id)
          ON DELETE CASCADE
      );
    `);

    await queryRunner.query(`
      CREATE INDEX idx_courses_college ON courses(college_id);
    `);

    // TIMETABLES
    await queryRunner.query(`
      CREATE TABLE timetables (
        id SERIAL PRIMARY KEY,
        course_id INT NOT NULL,
        day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
        start_time TIME NOT NULL,
        end_time TIME NOT NULL,
        CONSTRAINT fk_timetable_course
          FOREIGN KEY (course_id)
          REFERENCES courses(id)
          ON DELETE CASCADE
      );
    `);

    await queryRunner.query(`
      CREATE INDEX idx_timetable_course ON timetables(course_id);
    `);

    // STUDENT_COURSES (Many-to-Many)
    await queryRunner.query(`
      CREATE TABLE student_courses (
        id SERIAL PRIMARY KEY,
        student_id INT NOT NULL,
        course_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        CONSTRAINT fk_sc_student
          FOREIGN KEY (student_id)
          REFERENCES students(id)
          ON DELETE CASCADE,
        CONSTRAINT fk_sc_course
          FOREIGN KEY (course_id)
          REFERENCES courses(id)
          ON DELETE CASCADE,
        CONSTRAINT unique_student_course UNIQUE (student_id, course_id)
      );
    `);

    await queryRunner.query(`
      CREATE INDEX idx_student_course_student ON student_courses(student_id);
    `);

    await queryRunner.query(`
      CREATE INDEX idx_student_course_course ON student_courses(course_id);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS student_courses`);
    await queryRunner.query(`DROP TABLE IF EXISTS timetables`);
    await queryRunner.query(`DROP TABLE IF EXISTS courses`);
    await queryRunner.query(`DROP TABLE IF EXISTS students`);
    await queryRunner.query(`DROP TABLE IF EXISTS colleges`);
  }
}
