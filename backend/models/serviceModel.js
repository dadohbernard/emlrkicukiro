import db from '../config/db.js';

const registerService = async (serviceData) => {
  const { s_title, s_description } = serviceData;

  const query = `
    INSERT INTO services (s_title, s_description)
    VALUES ($1, $2)
    RETURNING *;
  `;

  const values = [s_title, s_description];
  const { rows } = await db.query(query, values);
  return rows[0];
};


const getAllServices = async () => {
    const query = 'SELECT * FROM services;';
    const { rows } = await db.query(query);
    return rows;
  };

export { registerService, getAllServices  };
