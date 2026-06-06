import { supabase } from "../lib/supabase";

export async function clockIn(employeeId: string) {
  const today = new Date().toISOString().split("T")[0];

  const { data: existing } = await supabase
    .from("attendance")
    .select("*")
    .eq("employee_id", employeeId)
    .eq("attendance_date", today)
    .single();

  if (existing) {
    throw new Error("Employee has already clocked in today.");
  }

  const { data, error } = await supabase.from("attendance").insert({
    employee_id: employeeId,
    attendance_date: today,
    clock_in: new Date().toISOString(),
    status: "Present",
  });

  if (error) throw error;
  return data;
}

export async function clockOut(employeeId: string) {
  const today = new Date().toISOString().split("T")[0];

  const { data: record, error: fetchError } = await supabase
    .from("attendance")
    .select("*")
    .eq("employee_id", employeeId)
    .eq("attendance_date", today)
    .single();

  if (fetchError || !record) {
    throw new Error("No clock-in record found for today.");
  }

  if (record.clock_out) {
    throw new Error("Employee has already clocked out today.");
  }

  const clockInTime = new Date(record.clock_in);
  const clockOutTime = new Date();
  const hoursWorked =
    (clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60 * 60);

  const overtimeHours = hoursWorked > 8 ? hoursWorked - 8 : 0;

  const { data, error } = await supabase
    .from("attendance")
    .update({
      clock_out: clockOutTime.toISOString(),
      hours_worked: Number(hoursWorked.toFixed(2)),
      overtime_hours: Number(overtimeHours.toFixed(2)),
    })
    .eq("id", record.id);

  if (error) throw error;
  return data;
}

export async function getTodayAttendance() {
  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("attendance")
    .select(`
      *,
      employees (
        employee_number,
        first_name,
        last_name
      )
    `)
    .eq("attendance_date", today)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

