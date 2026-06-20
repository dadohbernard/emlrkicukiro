import { registerOffering, getAllOfferings  } from '../models/offeringModel.js';

const registerNewOffering = async (req, res) => {
  const { service_id, o_date, o_amount, o_types, o_title } = req.body;

  try {
    const newOffering = await registerOffering({
      service_id,
      o_date,
      o_amount,
      o_types,
      o_title
    });

    res.status(201).json(newOffering);
  } catch (error) {
    console.error('Error registering offering:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



const fetchAllOfferings = async (req, res) => {
    try {
      const offerings = await getAllOfferings();
      res.status(200).json(offerings);
    } catch (error) {
      console.error('Error fetching offerings:', error);
      res.status(500).json({ message: 'Server error' });
    }
  };
  
export { registerNewOffering, fetchAllOfferings };
