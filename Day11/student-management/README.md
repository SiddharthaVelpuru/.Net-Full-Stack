# Student Management (Angular)

Angular application demonstrating component interlinking, a reusable component, and
static, dynamic and query-parameter routing. Uses static data only (no backend).

## Run

```bash
npm install
ng serve
```

Open http://localhost:4200

## Routes

| URL | Page |
| --- | --- |
| `/home` | Welcome page |
| `/about` | About the institution |
| `/students` | All student cards |
| `/students?department=CSE` | Students filtered by department (CSE / ECE / IT / EEE / MECH / CIVIL) |
| `/students/101` | Details of one student (dynamic route, id read with `ActivatedRoute`) |

## Folder structure

```
src/app/
  components/
    header/  footer/  home/  about/
    students/  student-card/  student-details/
  data/students.data.ts        static student data
  models/student.model.ts      Student interface
  services/student.service.ts  getAll / getById / getByDepartment
  app.routes.ts                route definitions
```
