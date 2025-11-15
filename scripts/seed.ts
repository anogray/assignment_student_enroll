import { Course } from '../src/courses/courses.entity';
import { AppDataSource } from '../data-source';
import { College } from '../src/colleges/college.entity';
import { Student } from '../src/students/student.entity';
import { Timetable } from '../src/timetables/timetable.entity';

async function seed() {
  await AppDataSource.initialize();
  const cRepo = AppDataSource.getRepository(College);
  const sRepo = AppDataSource.getRepository(Student);
  const crRepo = AppDataSource.getRepository(Course);
  const tRepo = AppDataSource.getRepository(Timetable);

  const college = cRepo.create({ name: 'Demo College' });
  await cRepo.save(college);

  const s1 = sRepo.create({ name: 'Alice', collegeId: college.id });
  const s2 = sRepo.create({ name: 'Bob', collegeId: college.id });
  await sRepo.save([s1, s2]);

  const course1 = crRepo.create({
    code: 'CS101',
    name: 'Intro CS',
    collegeId: college.id,
  });
  const course2 = crRepo.create({
    code: 'MA204',
    name: 'Calculus II',
    collegeId: college.id,
  });
  await crRepo.save([course1, course2]);

  const t1 = tRepo.create({
    courseId: course1.id,
    dayOfWeek: 1,
    startTime: '09:00:00',
    endTime: '10:00:00',
  });
  const t2 = tRepo.create({
    courseId: course2.id,
    dayOfWeek: 1,
    startTime: '09:30:00',
    endTime: '10:30:00',
  });
  await tRepo.save([t1, t2]);

  console.log('Seed complete');
  process.exit(0);
}
seed();
