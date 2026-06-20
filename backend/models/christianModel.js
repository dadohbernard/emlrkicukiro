import db from '../config/db.js';

// Register a new Christian
const registerChristian = async (christianData) => {
  const {
    id, full_name, national_id, phone_number, email, sex, date_of_birth,
    education_level, field_of_study, professional_training, baptized, date_of_baptism,
    parish_of_baptism, godparent_name, marital_status, spouse_name, church_wedding,
    church_wedding_date, church_wedding_parish, civil_wedding, civil_wedding_date,
    widowed, death_date, widowed_spouse_name, divorced, divorce_date, divorced_spouse_name,
    employed, job_description, district, sector, cell, village, isibo, church_roles,
    choir_member, choir_group, has_children_under_12, num_children_under_12,
    num_children_in_kicukiro, num_children_outside_kicukiro, spouse_prays_in_emrl,
    registered_phone_number, comments, school,
  } = christianData;

  const timestamp = new Date().toISOString().split('T')[0];

  const query = `
    INSERT INTO christian (
      id, timestamp, full_name, national_id, phone_number, email, sex, date_of_birth, 
      education_level, field_of_study, professional_training, baptized, date_of_baptism, 
      parish_of_baptism, godparent_name, marital_status, spouse_name, church_wedding, 
      church_wedding_date, church_wedding_parish, civil_wedding, civil_wedding_date, 
      widowed, death_date, widowed_spouse_name, divorced, divorce_date, 
      divorced_spouse_name, employed, job_description, district, sector, cell, village, 
      isibo, church_roles, choir_member, choir_group, has_children_under_12, 
      num_children_under_12, num_children_in_kicukiro, num_children_outside_kicukiro, 
      spouse_prays_in_emrl, registered_phone_number, comments, school
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    id, timestamp, full_name, national_id, phone_number, email, sex, date_of_birth,
    education_level, field_of_study, professional_training, baptized, date_of_baptism,
    parish_of_baptism, godparent_name, marital_status, spouse_name, church_wedding,
    church_wedding_date, church_wedding_parish, civil_wedding, civil_wedding_date,
    widowed, death_date, widowed_spouse_name, divorced, divorce_date, divorced_spouse_name,
    employed, job_description, district, sector, cell, village, isibo, church_roles,
    choir_member, choir_group, has_children_under_12, num_children_under_12,
    num_children_in_kicukiro, num_children_outside_kicukiro, spouse_prays_in_emrl,
    registered_phone_number, comments, school,
  ];

  const [result] = await db.query(query, values);
  return result.insertId;
};

// Get all Christians
const getAllChristians = async () => {
  const query = 'SELECT * FROM christian;';
  const [rows] = await db.query(query);
  return rows;
};

// Get Christian by ID
const getChristianById = async (id) => {
  const query = 'SELECT * FROM christian WHERE id = ?;';
  const [rows] = await db.query(query, [id]);
  return rows[0];
};

const updateChristianInDB = async (id, data) => {
  const [existing] = await db.query('SELECT * FROM christian WHERE id = ?', [id]);
  if (existing.length === 0) return null;

  const updated = { ...existing[0], ...data };

  const query = `
    UPDATE christian SET
      full_name = ?, national_id = ?, phone_number = ?, email = ?, sex = ?, 
      date_of_birth = ?, education_level = ?, field_of_study = ?, 
      professional_training = ?, baptized = ?, date_of_baptism = ?, 
      parish_of_baptism = ?, godparent_name = ?, marital_status = ?, 
      spouse_name = ?, church_wedding = ?, church_wedding_date = ?, 
      church_wedding_parish = ?, civil_wedding = ?, civil_wedding_date = ?, 
      widowed = ?, death_date = ?, widowed_spouse_name = ?, divorced = ?, 
      divorce_date = ?, divorced_spouse_name = ?, employed = ?, 
      job_description = ?, district = ?, sector = ?, cell = ?, village = ?, 
      isibo = ?, church_roles = ?, choir_member = ?, choir_group = ?, 
      has_children_under_12 = ?, num_children_under_12 = ?, 
      num_children_in_kicukiro = ?, num_children_outside_kicukiro = ?, 
      spouse_prays_in_emrl = ?, registered_phone_number = ?, comments = ?, 
      status = ?, studied = ?, school = ?, gusoma = ?
    WHERE id = ?
  `;

  const values = [
    updated.full_name,
    updated.national_id,
    updated.phone_number,
    updated.email,
    updated.sex,
    updated.date_of_birth,
    updated.education_level,
    updated.field_of_study,
    updated.professional_training,
    updated.baptized,
    updated.date_of_baptism,
    updated.parish_of_baptism,
    updated.godparent_name,
    updated.marital_status,
    updated.spouse_name,
    updated.church_wedding,
    updated.church_wedding_date,
    updated.church_wedding_parish,
    updated.civil_wedding,
    updated.civil_wedding_date,
    updated.widowed,
    updated.death_date,
    updated.widowed_spouse_name,
    updated.divorced,
    updated.divorce_date,
    updated.divorced_spouse_name,
    updated.employed,
    updated.job_description,
    updated.district,
    updated.sector,
    updated.cell,
    updated.village,
    updated.isibo,
    updated.church_roles,
    updated.choir_member,
    updated.choir_group,
    updated.has_children_under_12,
    updated.num_children_under_12,
    updated.num_children_in_kicukiro,
    updated.num_children_outside_kicukiro,
    updated.spouse_prays_in_emrl,
    updated.registered_phone_number,
    updated.comments,
    updated.status,
    updated.studied,
    updated.school,
    updated.gusoma,
    id
  ];

  await db.query(query, values);
  return true;
};
const getPendingUpdates = async () => {
  const query = `SELECT c.*, u.name as requester_name 
                FROM christian c
                JOIN users u ON c.requested_by = u.id
                WHERE c.update_status = 'pending'`;
  const [rows] = await db.query(query);
  return rows;
};

const approveChristianUpdate = async (id, adminId) => {
  await db.beginTransaction();
  try {
    // Get the pending update
    const [christian] = await db.query(`
      SELECT pending_updates FROM christian WHERE id = ?
    `, [id]);

    if (!christian || !christian.pending_updates) {
      throw new Error('No pending updates found');
    }

    const updates = JSON.parse(christian.pending_updates);

    // Apply the updates
    await db.query(`
      UPDATE christian
      SET ?
      WHERE id = ?
    `, [updates, id]);

    // Update status
    await db.query(`
      UPDATE christian
      SET 
        update_status = 'approved',
        approved_by = ?,
        pending_updates = NULL,
        current_data = NULL
      WHERE id = ?
    `, [adminId, id]);

    await db.commit();
    return true;
  } catch (error) {
    await db.rollback();
    throw error;
  }
};

const rejectChristianUpdate = async (id, adminId) => {
  await db.query(`
    UPDATE christian
    SET 
      update_status = 'rejected',
      approved_by = ?,
      pending_updates = NULL
    WHERE id = ?
  `, [adminId, id]);
  return true;
};


export {
  registerChristian,
  getAllChristians,
  getChristianById,
  updateChristianInDB,
  getPendingUpdates,
  approveChristianUpdate,
  rejectChristianUpdate
};
