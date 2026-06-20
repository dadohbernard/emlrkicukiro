import { 
  registerChild, 
  getChildrenByCId, 
  getChildrenByNId, 
  getAllChildren as getAllChildrenFromModel,
  updateChild,  // Make sure to import these
  deleteChild   // from your model
} from '../models/childModel.js';

const registerNewChild = async (req, res) => {
  const { full_name, date_of_birth, status, parent_national_id } = req.body;

  try {
    const newChild = await registerChild({ full_name, date_of_birth, status, parent_national_id });
    res.status(201).json(newChild);
  } catch (error) {
    console.error('Error registering child:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchChildrenByCId = async (req, res) => {
  const { id } = req.params;

  try {
    const child = await getChildrenByCId(id);
    if (!child) {
      return res.status(404).json({ message: 'No child found' });
    }
    res.status(200).json(child);
  } catch (error) {
    console.error('Error fetching child by id:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchChildrenByNId = async (req, res) => {
  const { nid } = req.params;

  try {
    const child = await getChildrenByNId(nid);
    if (!child) {
      return res.status(404).json({ message: 'No child found with the given national ID' });
    }
    res.status(200).json(child);
  } catch (error) {
    console.error('Error fetching child by national ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchAllChildren = async (req, res) => {
  try {
    const allChildren = await getAllChildrenFromModel();
    res.status(200).json(allChildren);
  } catch (error) {
    console.error('Error fetching all children:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateChildById = async (req, res) => {
  const { id } = req.params;
  const childData = req.body;

  try {
    const updatedChild = await updateChild(id, childData);
    if (!updatedChild) {
      return res.status(404).json({ message: 'Child not found' });
    }
    res.status(200).json(updatedChild);
  } catch (error) {
    console.error('Error updating child:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteChildById = async (req, res) => {
  const { id } = req.params;

  try {
    const isDeleted = await deleteChild(id);
    if (!isDeleted) {
      return res.status(404).json({ message: 'Child not found' });
    }
    res.status(200).json({ message: 'Child deleted successfully' });
  } catch (error) {
    console.error('Error deleting child:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export {
  registerNewChild,
  fetchChildrenByCId,
  fetchChildrenByNId,
  fetchAllChildren,
  updateChildById,
  deleteChildById
};