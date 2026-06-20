import db from '../config/db.js';

const registerChild = async (childData) => {
  const { full_name, date_of_birth, status, parent_national_id } = childData;

  const query = `
    INSERT INTO children (
      full_name, date_of_birth, status, parent_national_id
    )
    VALUES (?, ?, ?, ?);
  `;

  const values = [full_name, date_of_birth, status, parent_national_id];
  
  const [result] = await db.execute(query, values);

  const selectQuery = `SELECT * FROM children WHERE id = ?`;
  const [child] = await db.execute(selectQuery, [result.insertId]);
  return child[0];
};

const getChildrenByCId = async (id) => {
  const query = `SELECT * FROM children WHERE id = ?`;
  const [rows] = await db.execute(query, [id]);
  return rows.length === 0 ? null : rows[0];
};

const getChildrenByNId = async (parent_national_id) => {
  const query = `SELECT * FROM children WHERE parent_national_id = ?`;
  const [rows] = await db.execute(query, [parent_national_id]);
  return rows.length === 0 ? null : rows;
};

const getAllChildren = async () => {
  const query = `SELECT * FROM children`;
  const [rows] = await db.execute(query);
  return rows;
};

const updateChild = async (id, childData) => {
  const { full_name, date_of_birth, status, parent_national_id } = childData;

  const query = `
    UPDATE children
    SET full_name = ?, date_of_birth = ?, status = ?, parent_national_id = ?
    WHERE id = ?;
  `;

  const values = [full_name, date_of_birth, status, parent_national_id, id];
  
  await db.execute(query, values);

  const [updatedChild] = await db.execute('SELECT * FROM children WHERE id = ?', [id]);
  return updatedChild[0];
};

const deleteChild = async (id) => {
  const query = `DELETE FROM children WHERE id = ?`;
  const [result] = await db.execute(query, [id]);
  return result.affectedRows > 0;
};

export {
  registerChild,
  getChildrenByCId,
  getChildrenByNId,
  getAllChildren,
  updateChild,
  deleteChild
};