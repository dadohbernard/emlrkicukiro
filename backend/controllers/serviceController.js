import { registerService, getAllServices  } from '../models/serviceModel.js';

const registerNewService = async (req, res) => {
  const { s_title, s_description } = req.body;

  try {
    const newService = await registerService({
      s_title,
      s_description
    });

    res.status(201).json(newService);
  } catch (error) {
    console.error('Error registering service:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



const fetchAllServices = async (req, res) => {
    try {
      const services = await getAllServices();
      res.status(200).json(services);
    } catch (error) {
      console.error('Error fetching services:', error);
      res.status(500).json({ message: 'Server error' });
    }
  };

export { registerNewService, fetchAllServices  };
