import { render, screen, fireEvent } from "@testing-library/react";
import Dashboard from "../src/components/Dashboard";

test("renders Mark Attendance buttons", () => {
  render(<Dashboard />);
  
  const buttons = screen.getAllByText("MARK ATTENDANCE");
  expect(buttons.length).toBe(3); // 3 students → 3 buttons
});

test("initial status should be Absent", () => {
  render(<Dashboard />);
  
  // Check names
  expect(screen.getByText("Roy - A")).toBeInTheDocument();
  expect(screen.getByText("Anna - A")).toBeInTheDocument();
  expect(screen.getByText("Sam - B")).toBeInTheDocument();

  // Check that all 3 students are "Absent"
  const statuses = screen.getAllByText("Status: Absent");
  expect(statuses.length).toBe(3);
});

test("clicking Mark Attendance updates only that student's status to Present", () => {
  render(<Dashboard />);
  
  const button = screen.getAllByText("MARK ATTENDANCE")[0]; // first student's button
  fireEvent.click(button);

  // Roy should now be Present
  expect(screen.getByText("Roy - A")).toBeInTheDocument();
  expect(screen.getByText("Status: Present")).toBeInTheDocument();

  // Anna and Sam should still be Absent
  const absentStatuses = screen.getAllByText("Status: Absent");
  expect(absentStatuses.length).toBe(2);
});
