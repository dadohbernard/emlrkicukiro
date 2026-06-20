import db from '../config/db.js';

const registerOffering = async (offeringData) => {
  const { service_id, o_date, o_amount, o_types, o_title } = offeringData;

  const query = `
    INSERT INTO offerings (service_id, o_date, o_amount, o_types, o_title)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  const values = [service_id, o_date, o_amount, o_types, o_title];
  const { rows } = await db.query(query, values);
  return rows[0];
};



const getAllOfferings = async () => {
    const query = 'SELECT * FROM offerings;';
    const { rows } = await db.query(query);
    return rows;
  };


export { registerOffering, getAllOfferings  };
