import db from '../config/db.js';

const sendAnnouncement = async (announcementData) => {
  const { a_title, a_description, a_recievers, a_date, a_receiver_contacts } = announcementData;

  const query = `
 INSERT INTO announcement (a_title, a_description, a_recievers, a_date, a_receiver_contacts) VALUES ($1, $2, $3, $4, $5)  RETURNING *;
  `;

  const values = [a_title, a_description, a_recievers, a_date, a_receiver_contacts ];
  const { rows } = await db.query(query, values);
  return rows[0];
};



const getAllAnnouncements = async () => {
    const query = 'SELECT * FROM announcement;';
    const { rows } = await db.query(query);
    return rows;
  };


export { sendAnnouncement, getAllAnnouncements  };
