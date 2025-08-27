import React, { useState } from "react";

const StudentCard = ({ name, section }) => {
  const [status, setStatus] = useState("Absent");

  const handleAttendance = () => {
    setStatus("Present");
  };

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{name} - {section}</h3>
      <p>Status: {status}</p>
      <button onClick={handleAttendance}>MARK ATTENDANCE</button>
    </div>
  );
};

const Dashboard = () => {
  const students = [
    { name: "Roy", section: "A" },
    { name: "Anna", section: "A" },
    { name: "Sam", section: "B" },
  ];

  return (
    <div>
      <h2 style={{display:'flex', justifyContent:'center'}}>Students Dashboard</h2>
      {students.map((s, index) => (
        <StudentCard key={index} name={s.name} section={s.section} />
      ))}
    </div>
  );
};

export default Dashboard;
