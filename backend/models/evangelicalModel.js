import db from '../config/db.js';

const registerEvangelicalTeam = async (teamData) => {
  const { e_names, e_district, e_sector, e_cell, e_village, e_leader } = teamData;

  const query = `
    INSERT INTO evangelical_team (e_names, e_district, e_sector, e_cell, e_village, e_leader)
    VALUES (?, ?, ?, ?, ?, ?);
  `;
  
  const values = [e_names, e_district, e_sector, e_cell, e_village, e_leader];
  
  // Use db.execute to execute the query for MySQL
  const [rows] = await db.execute(query, values);
  
  // Return the inserted row, including the e_id (auto-incremented)
  return rows;
};

const getAllEvangelicalTeams = async () => {
  const query = 'SELECT * FROM evangelical_team;';
  
  // Use db.execute for MySQL queries
  const [rows] = await db.execute(query);
  
  return rows;
};

export { registerEvangelicalTeam, getAllEvangelicalTeams };
