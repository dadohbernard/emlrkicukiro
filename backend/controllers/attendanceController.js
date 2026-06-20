import { registerAttendance, getAllAttendance  } from '../models/attendanceModel.js';

const registerNewAttendance = async (req, res) => {
  const { service_id, a_date, a_total_men, a_total_women, a_total_children, a_total_adult, a_all_total } = req.body;

  try {
    const newAttendance = await registerAttendance({
      service_id,
      a_date,
      a_total_men,
      a_total_women,
      a_total_children,
      a_total_adult,
      a_all_total
    });

    res.status(201).json(newAttendance);
  } catch (error) {
    console.error('Error registering attendance:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



const fetchAllAttendance = async (req, res) => {
    try {
      const attendance = await getAllAttendance();
      res.status(200).json(attendance);
    } catch (error) {
      console.error('Error fetching attendance records:', error);
      res.status(500).json({ message: 'Server error' });
    }
  };
export { registerNewAttendance, fetchAllAttendance };
