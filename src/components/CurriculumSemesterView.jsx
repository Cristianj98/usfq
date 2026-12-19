import { curriculumSemesters } from "../data/curriculumScreensData";
import { gradeNote } from "../data/kardexData";

export default function CurriculumSemesterView() {
  return (
    <section>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>AVANCE CURRICULAR POR SEMESTRE</strong>
      </h3>
      {curriculumSemesters.map((semester) => (
        <div key={semester.title}>
          <h3 className="mt-4">
            <strong>{semester.title}</strong>
          </h3>
          <hr />
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Materia</th>
                  <th>Nota</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {semester.courses.map((course) => (
                  <tr key={`${semester.title}-${course.nombre}`}>
                    <td>{course.nombre}</td>
                    <td>
                      {course.pending ? <span className="text-danger">*</span> : course.nota}
                    </td>
                    <td>
                      {course.pending ? (
                        <span className="text-danger">En Progreso</span>
                      ) : (
                        "Aprobada"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="text-danger">{gradeNote}</p>
    </section>
  );
}
