import type { Course } from "@/lib/data";

const studentGroups = [
  { key: "domestic", label: "Domestic students" },
  { key: "international", label: "International students" },
] as const;

const dollars = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 0,
});

function tuition(course: Course, group: keyof Course["tuitionPerSemester"]) {
  const semester = course.tuitionPerSemester[group];
  const annual = semester * course.semestersPerYear;
  return { semester, annual, total: annual * course.durationYears };
}

export function TuitionSummary({ course }: { course: Course }) {
  return (
    <dl className="tuition-summary">
      {studentGroups.map(({ key, label }) => (
        <div key={key}>
          <dt>{label}</dt>
          <dd>{dollars.format(tuition(course, key).annual)} per year</dd>
        </div>
      ))}
    </dl>
  );
}

const courseDetails = [
  { label: "AQF level", value: (course: Course) => course.level },
  { label: "Course duration", value: (course: Course) => `${course.durationYears} years` },
  { label: "Semesters per year", value: (course: Course) => course.semestersPerYear },
  { label: "Total semesters", value: (course: Course) => course.durationYears * course.semestersPerYear },
];

const feeRows = [
  { key: "semester", label: "Fee per semester" },
  { key: "annual", label: "Fee per year" },
  { key: "total", label: "Total tuition fee" },
] as const;

export function TuitionTable({ courses }: { courses: Course[] }) {
  return (
    <div className="data-wrap tuition-table-wrap" role="region" aria-label="Tuition fee schedule" tabIndex={0}>
      <table className="data-table tuition-table">
        <caption className="screen-reader-only">Course details and tuition fees</caption>
        <thead>
          <tr>
            <th scope="col">Particulars</th>
            {courses.map((course) => <th key={course.slug} scope="col">{course.title}</th>)}
          </tr>
        </thead>
        <tbody>
          {courseDetails.map(({ label, value }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {courses.map((course) => <td key={course.slug}>{value(course)}</td>)}
            </tr>
          ))}
        </tbody>
        {studentGroups.map(({ key, label }) => (
          <tbody key={key}>
            <tr><th scope="rowgroup" colSpan={courses.length + 1}>{label}</th></tr>
            {feeRows.map(({ key: fee, label: feeLabel }) => (
              <tr key={fee} className={fee === "total" ? "tuition-total" : undefined}>
                <th scope="row">{feeLabel}</th>
                {courses.map((course) => <td key={course.slug}>{dollars.format(tuition(course, key)[fee])}</td>)}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
