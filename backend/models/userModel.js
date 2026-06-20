// import db from '../config/db.js'; // Assuming db.js is your MySQL connection file

// // Find a user by email
// const findUserByEmail = async (email) => {
//   try {
//     const [rows] = await db.execute('SELECT * FROM users WHERE u_email = ?', [email]);
//     return rows[0]; // Return the first matched user or null
//   } catch (error) {
//     console.error('Error finding user by email:', error);
//     throw error;
//   }
// };

// // Create a new user
// const createUser = async (names, email, phone, password, position) => {
//   try {
//     const [result] = await db.execute(
//       'INSERT INTO users (u_names, u_email, u_phone, u_password, u_position) VALUES (?, ?, ?, ?, ?)',
//       [names, email, phone, password, position]
//     );
//     return { ...result, u_names: names, u_email: email, u_phone: phone, u_position: position }; 
//   } catch (error) {
//     console.error('Error creating user:', error);
//     throw error;
//   }
// };

// export { findUserByEmail, createUser };



import db from '../config/db.js';

const findUserByEmail = async (email) => {
  try {
    const [rows] = await db.execute(
      'SELECT u_id, u_names, u_email, u_phone, u_password, u_position FROM users WHERE u_email = ?', 
      [email]
    );
    return rows[0];
  } catch (error) {
    console.error('Error finding user by email:', error);
    throw error;
  }
};

const createUser = async (names, email, phone, password, position) => {
  try {
    const [result] = await db.execute(
      'INSERT INTO users (u_names, u_email, u_phone, u_password, u_position) VALUES (?, ?, ?, ?, ?)',
      [names, email, phone, password, position]
    );
    
    // Return the newly created user data
    return {
      insertId: result.insertId,
      u_names: names,
      u_email: email,
      u_phone: phone,
      u_position: position
    };
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export { findUserByEmail, createUser };