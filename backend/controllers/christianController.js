import {
  registerChristian,
  getAllChristians,
  getChristianById,
  updateChristianInDB,
} from '../models/christianModel.js';

const registerNewChristian = async (req, res) => {
  const data = req.body;

  try {
    const newChristian = await registerChristian(data);
    res.status(201).json({ message: 'Christian registered successfully', id: newChristian });
  } catch (error) {
    console.error('Error registering Christian:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const fetchAllChristians = async (req, res) => {
  try {
    const christians = await getAllChristians();
    res.status(200).json(christians);
  } catch (error) {
    console.error('Error fetching Christians:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchChristianById = async (req, res) => {
  const { id } = req.params;

  try {
    const christian = await getChristianById(id);
    if (!christian) {
      return res.status(404).json({ message: 'Christian not found' });
    }
    res.status(200).json(christian);
  } catch (error) {
    console.error('Error fetching Christian by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateChristian = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const success = await updateChristianInDB(id, data);
    if (!success) {
      return res.status(404).json({ message: 'Christian not found' });
    }

    res.status(200).json({ message: 'Christian updated successfully' });
  } catch (error) {
    console.error('Error updating Christian:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


export {
  registerNewChristian,
  fetchAllChristians,
  fetchChristianById,
  updateChristian,
};
