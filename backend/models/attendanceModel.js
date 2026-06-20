import db from '../config/db.js';

const registerAttendance = async (attendanceData) => {
  const { service_id, a_date, a_total_men, a_total_women, a_total_children, a_total_adult, a_all_total } = attendanceData;

  const query = `
    INSERT INTO attendance (service_id, a_date, a_total_men, a_total_women, a_total_children, a_total_adult, a_all_total)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;

  const values = [service_id, a_date, a_total_men, a_total_women, a_total_children, a_total_adult, a_all_total];
  const { rows } = await db.query(query, values);
  return rows[0];
};



const getAllAttendance = async () => {
    const query = 'SELECT * FROM attendance;';
    const { rows } = await db.query(query);
    return rows;
  };
export { registerAttendance, getAllAttendance };
