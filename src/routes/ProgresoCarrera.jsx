import { Fragment, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { cappData } from "../data/cappData";

// Spanish date/time formatter, same shape as the Kardex footer.
function formatNow() {
  const now = new Date();
  const days = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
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
  return `${days[now.getDay()]}, ${now.getDate()} de ${
    months[now.getMonth()]
  } de ${now.getFullYear()} | ${hours}:${minutes}`;
}

// Bootstrap palette so the donut matches the badge colors.
const DONUT_COLORS = {
  aprobados: "#198754", // success
  enProgreso: "#0dcaf0", // info
  faltantes: "#dc3545", // danger
};

const CUMPLE_ICONS = {
  success: "fa-check",
  danger: "fa-xmark",
  info: "fa-refresh",
};

// Lightweight SVG donut: r is chosen so the circumference is ~100 units,
// which lets percentages map directly onto stroke-dasharray segments.
function DonutChart({ execution }) {
  const segments = [
    { key: "aprobados", color: DONUT_COLORS.aprobados },
    { key: "enProgreso", color: DONUT_COLORS.enProgreso },
    { key: "faltantes", color: DONUT_COLORS.faltantes },
  ];

  let cumulative = 0;
  const arcs = segments.map((segment) => {
    const percent = parseFloat(execution[segment.key].porcentaje);
    const arc = (
      <circle
        key={segment.key}
        cx="21"
        cy="21"
        r="15.9155"
        fill="none"
        stroke={segment.color}
        strokeWidth="6"
        strokeDasharray={`${percent} ${100 - percent}`}
        strokeDashoffset={`${-cumulative}`}
      />
    );
    cumulative += percent;
    return arc;
  });

  return (
    <svg
      className="capp-donut"
      viewBox="0 0 42 42"
      role="img"
      aria-label={`Porcentaje de avance: ${execution.aprobados.porcentaje} aprobados, ${execution.enProgreso.porcentaje} en progreso, ${execution.faltantes.porcentaje} faltantes`}
    >
      <circle
        cx="21"
        cy="21"
        r="15.9155"
        fill="none"
        stroke="#e9ecef"
        strokeWidth="6"
      />
      <g transform="rotate(-90 21 21)">{arcs}</g>
    </svg>
  );
}

export default function ProgresoCarrera() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const timestamp = useMemo(() => formatNow(), []);
  const [tipoCapp, setTipoCapp] = useState("PC");
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [secondCareerOpen, setSecondCareerOpen] = useState(false);

  const initials = useMemo(
    () =>
      cappData.student.nombre
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase(),
    [],
  );

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  // Segunda Carrera has no baked data: keep it selected, explain, and fall
  // back to Primera Carrera whenever the modal is dismissed.
  function handleTipoChange(event) {
    const value = event.target.value;
    if (value === "SC") {
      setTipoCapp("SC");
      setSecondCareerOpen(true);
      return;
    }
    setTipoCapp(value);
  }

  function closeSecondCareer() {
    setSecondCareerOpen(false);
    setTipoCapp("PC");
  }

  function handleRun() {
    if (tipoCapp === "SC") {
      setSecondCareerOpen(true);
      return;
    }
    // The report is fully client-side: the "Cursos faltantes" filter is
    // already applied to the rendered rows, so running just keeps it visible.
  }

  const visibleGroups = cappData.groups
    .map((group) => ({
      ...group,
      rows: onlyMissing
        ? group.rows.filter((row) => row.cumple !== "success")
        : group.rows,
    }))
    .filter((group) => group.rows.length > 0);

  const execution = cappData.execution;

  return (
    <div className="capp-page">
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-negro-escamas fixed-top">
          <div className="container-fluid">
            <a className="navbar-brand">{cappData.title}</a>
            <div className="d-flex">
              <span className="navbar-text text-white">
                <span className="d-none d-sm-inline-block">
                  Bienvenido, <b>{cappData.student.nombre}</b>
                </span>
                <span className="capp-avatar" aria-hidden="true">
                  {initials}
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-dark mx-1"
                  onClick={handleLogout}
                >
                  <i className="fas fa-right-from-bracket" aria-hidden="true"></i>{" "}
                  Salir
                </button>
              </span>
            </div>
          </div>
        </nav>
      </header>

      <div className="bgUsfq">
        <div className="p-4 bg-beige">
          <div className="row">
            <div className="col-md-12 col-sm-12">
              <div className="mb-2 row">
                <div className="col-sm-3"></div>
                <div className="col-sm-8">
                  <div className="row">
                    <div className="col-auto">
                      <label className="col-form-label form-label text-end mx-2">
                        <strong>Nombre:</strong> {cappData.student.nombre}
                      </label>
                    </div>
                    <div className="col-auto">
                      <label
                        className="col-form-label form-label text-end mx-2"
                        htmlFor="capp-tipo"
                      >
                        <strong>Tipo de CAPP:</strong>
                      </label>
                    </div>
                    <div className="col-auto">
                      <select
                        id="capp-tipo"
                        className="form-select form-select-sm"
                        value={tipoCapp}
                        onChange={handleTipoChange}
                      >
                        {cappData.tipoCappOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-auto">
                      <label
                        className="col-form-label form-label text-end mx-2"
                        htmlFor="capp-faltantes"
                      >
                        <strong>Cursos faltantes:</strong>
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        id="capp-faltantes"
                        className="form-check-input"
                        type="checkbox"
                        style={{ padding: "10px" }}
                        checked={onlyMissing}
                        onChange={(event) =>
                          setOnlyMissing(event.target.checked)
                        }
                      />
                    </div>
                    <div className="col-auto">
                      <button
                        type="button"
                        className="btn btn-sm btn-success"
                        onClick={handleRun}
                      >
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>{" "}
                        Ejecutar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p></p>
        </div>

        <div className="row mx-0 menu-gris mb-4">
          <nav className="navbar navbar-expand-lg">
            <div className="container">
              <p className="mb-0">&nbsp;</p>
            </div>
          </nav>
        </div>

        <div className="container">
          <div className="row pt-3">
            <div className="col-md-6">
              <h3 className="mb-0">Información del Alumno y Carrera</h3>
            </div>
            <div className="col-md-6">
              <p className="text-end mb-0">
                <strong>{cappData.notice}</strong>
              </p>
            </div>
            <div className="col-md-12">
              <hr />
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Nombre del Alumno:</strong>
                </div>
                <div className="col-md-8">
                  {cappData.student.nombre} [{cappData.student.codigo}]
                </div>
              </div>
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Colegio:</strong>
                </div>
                <div className="col-md-8">{cappData.student.colegio}</div>
              </div>
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Carrera:</strong>
                </div>
                <div className="col-md-8">{cappData.student.carrera}</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Campus:</strong>
                </div>
                <div className="col-md-8">{cappData.student.campus}</div>
              </div>
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Estatus:</strong>
                </div>
                <div className="col-md-8">{cappData.student.estatus}</div>
              </div>
              <div className="row">
                <div className="col-md-4 text-end">
                  <strong>Atributos:</strong>
                </div>
                <div className="col-md-8">
                  {cappData.student.atributos.map((atributo, index) => (
                    <span key={atributo}>
                      {index > 0 ? <br /> : null}
                      {atributo}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="row pt-3">
            <div className="col-md-12">
              <h3 className="mb-0">Detalle Ejecución CAPP</h3>
            </div>
            <div className="col-md-12">
              <hr />
            </div>
            <div className="col-md-4">
              <div className="row">
                <div className="col-md-6 text-end">
                  <strong>Código Carrera:</strong>
                </div>
                <div className="col-md-6">{execution.codigoCarrera}</div>
              </div>
              <div className="row">
                <div className="col-md-6 text-end">
                  <strong>CAPP No.:</strong>
                </div>
                <div className="col-md-6">{execution.cappNo}</div>
              </div>
              <div className="row">
                <div className="col-md-6 text-end">
                  <strong>Fecha/Hora ejecución:</strong>
                </div>
                <div className="col-md-6">{execution.fechaHora}</div>
              </div>
              <div className="row">
                <div className="col-md-6 text-end">
                  <strong>Periodo de Evaluación:</strong>
                </div>
                <div className="col-md-6">{execution.periodoEvaluacion}</div>
              </div>
              <div className="row">
                <div className="col-md-6 text-end">
                  <strong>Periodo de Catálogo:</strong>
                </div>
                <div className="col-md-6">{execution.periodoCatalogo}</div>
              </div>
            </div>
            <div className="col-md-8">
              <div className="row">
                <div className="col-md-3 text-end">
                  <strong>Porcentaje de avance:</strong>
                </div>
                <div className="col-md-9">
                  <div className="row">
                    <div className="col-7">
                      <DonutChart execution={execution} />
                    </div>
                    <div className="col-5 capp-stats">
                      <p className="mt-5 mb-0">
                        <strong>{execution.requisitos}</strong> requisitos del
                        programa
                      </p>
                      <p className="mb-0">
                        <strong>{execution.aprobados.cantidad}</strong> requisitos
                        aprobados -{" "}
                        <strong>{execution.aprobados.porcentaje}</strong>
                      </p>
                      <p className="mb-0">
                        <strong>{execution.enProgreso.cantidad}</strong>{" "}
                        requisitos en progreso -{" "}
                        <strong>{execution.enProgreso.porcentaje}</strong>
                      </p>
                      <p className="mb-0">
                        <strong>{execution.faltantes.cantidad}</strong> requisitos
                        faltantes -{" "}
                        <strong>{execution.faltantes.porcentaje}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <h3 className="mt-2">{cappData.program}</h3>
            </div>
            <div className="col-md-12">
              <div className="table-responsive">
                <table className="table table-hover capp-table">
                  <thead>
                    <tr>
                      <th>Curso Malla</th>
                      <th>Materia Malla</th>
                      <th>Curso</th>
                      <th>Materia</th>
                      <th className="text-center">Créditos</th>
                      <th className="text-center">Cumple</th>
                      <th className="text-center">Período</th>
                      <th className="text-center">NRC</th>
                      <th className="text-center">Nota</th>
                      <th className="text-center">Nota Requerida</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleGroups.map((group) => (
                      <Fragment key={group.name}>
                        <tr className="table-primary">
                          <th colSpan={10}>{group.name}</th>
                        </tr>
                        {group.rows.map((row, index) => (
                          <tr key={`${group.name}-${row.cursoMalla}-${index}`}>
                            <td>{row.cursoMalla}</td>
                            <td>{row.materiaMalla}</td>
                            <td className="nowrap">{row.curso}</td>
                            <td>{row.materia ?? ""}</td>
                            <td className="text-center">{row.creditos}</td>
                            <td className="text-center">
                              <span
                                className={`badge rounded-pill text-bg-${row.cumple}`}
                                title={row.cumpleLabel}
                                aria-label={row.cumpleLabel}
                              >
                                <i
                                  className={`fa ${
                                    CUMPLE_ICONS[row.cumple] || "fa-check"
                                  }`}
                                  aria-hidden="true"
                                ></i>
                              </span>
                            </td>
                            <td className="text-center">{row.periodo ?? ""}</td>
                            <td className="text-center">{row.nrc ?? ""}</td>
                            <td className="text-center">{row.nota ?? ""}</td>
                            <td className="text-center">
                              {row.notaRequerida ?? ""}
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                    <tr>
                      <th colSpan={4}>Total</th>
                      <th className="text-center">{cappData.total}</th>
                      <th colSpan={5}></th>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <p>
            <strong>Importante:</strong> {cappData.warning}
          </p>

          <div className="container text-end my-5">
            Fecha | hora actual: {timestamp}
          </div>
        </div>
      </div>

      {secondCareerOpen ? (
        <>
          <div
            className="modal-backdrop show d-block"
            onClick={closeSecondCareer}
          ></div>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="capp-sc-title"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeSecondCareer();
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <p className="modal-title h5" id="capp-sc-title">
                    Información del alumno
                  </p>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={closeSecondCareer}
                  ></button>
                </div>
                <div className="modal-body">
                  La información del alumno no existe.
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={closeSecondCareer}
                  >
                    Aceptar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
