import { sendAnnouncement, getAllAnnouncements  } from '../models/announcementModel.js';
const sendNewAnnouncement = async (req, res) => {
  const { a_title, a_description, a_recievers, a_date, a_receiver_contacts } = req.body;

  try {
    const newAnnouncement = await sendAnnouncement({
      a_title,
      a_description,
      a_recievers,
      a_date,
      a_receiver_contacts     
    });

    res.status(201).json(newAnnouncement);
  } catch (error) {
    console.error('Error send announcement:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



const fetchAllAnnouncements = async (req, res) => {
    try {
      const announcements = await getAllAnnouncements();
      res.status(200).json(announcements);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      res.status(500).json({ message: 'Server error' });
    }
  };
  
export { sendNewAnnouncement, fetchAllAnnouncements };
