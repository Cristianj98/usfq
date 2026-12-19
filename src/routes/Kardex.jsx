import { useMemo } from "react";
import Navbar from "../components/Navbar";
import StudentInfo from "../components/StudentInfo";
import CoursesTable from "../components/CoursesTable";
import SummaryTable, { ModalityTotals } from "../components/SummaryTable";
import SemesterTracking from "../components/SemesterTracking";
import CurriculumSemesterView from "../components/CurriculumSemesterView";
import { summary } from "../data/kardexData";

function formatNow() {
  const now = new Date();
  const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${days[now.getDay()]}, ${now.getDate()} de ${months[now.getMonth()]} de ${now.getFullYear()} | ${hours}:${minutes}`;
}

export default function Kardex() {
  const timestamp = useMemo(() => formatNow(), []);

  return (
    <div className="bgUsfq">
      <Navbar />
      <div className="row mx-0 menu-gris mb-4">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <p className="mb-0">&nbsp;</p>
          </div>
        </nav>
      </div>
      <div className="container">
        <ul className="nav nav-tabs" id="myTab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="materia-tab"
              data-bs-toggle="tab"
              data-bs-target="#materia-tab-pane"
              type="button"
              role="tab"
              aria-controls="materia-tab-pane"
              aria-selected="true"
            >
              Kardex por Materia
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="semestre-tab"
              data-bs-toggle="tab"
              data-bs-target="#semestre-tab-pane"
              type="button"
              role="tab"
              aria-controls="semestre-tab-pane"
              aria-selected="false"
            >
              Kardex Seguimiento Académico
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="avance-tab"
              data-bs-toggle="tab"
              data-bs-target="#avance-tab-pane"
              type="button"
              role="tab"
              aria-controls="avance-tab-pane"
              aria-selected="false"
            >
              Avance Curricular por Semestre
            </button>
          </li>
        </ul>
        <div className="tab-content border border-top-0 rounded-bottom border-opacity-25 p-3" id="myTabContent">
          <div
            className="tab-pane fade show active"
            id="materia-tab-pane"
            role="tabpanel"
            aria-labelledby="materia-tab"
            tabIndex={0}
          >
            <StudentInfo />
            <CoursesTable />
            <SummaryTable title="RESUMEN KÁRDEX" rows={summary} bordered />
            <ModalityTotals />
          </div>
          <div
            className="tab-pane fade"
            id="semestre-tab-pane"
            role="tabpanel"
            aria-labelledby="semestre-tab"
            tabIndex={0}
          >
            <StudentInfo />
            <SemesterTracking />
          </div>
          <div
            className="tab-pane fade"
            id="avance-tab-pane"
            role="tabpanel"
            aria-labelledby="avance-tab"
            tabIndex={0}
          >
            <StudentInfo />
            <CurriculumSemesterView />
          </div>
        </div>
        <div className="text-end my-5">Fecha | hora actual: {timestamp}</div>
      </div>
    </div>
  );
}
