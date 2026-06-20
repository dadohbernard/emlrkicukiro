import { registerEvangelicalTeam, getAllEvangelicalTeams } from '../models/evangelicalModel.js';

const registerEvangelical = async (req, res) => {
  const { e_names, e_district, e_sector, e_cell, e_village, e_leader } = req.body;

  // Ensure all required fields are provided
  if (!e_names || !e_district || !e_sector || !e_cell || !e_village || !e_leader) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // Register the new evangelical team in the database
    const newEvangelicalTeam = await registerEvangelicalTeam({
      e_names, 
      e_district, 
      e_sector, 
      e_cell, 
      e_village, 
      e_leader
    });

    // Respond with the created team
    res.status(201).json(newEvangelicalTeam);
  } catch (error) {
    console.error('Error registering evangelical team:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchAllEvangelicalTeams = async (req, res) => {
  try {
    // Fetch all evangelical teams
    const evangelicalTeams = await getAllEvangelicalTeams();
    res.status(200).json(evangelicalTeams);
  } catch (error) {
    console.error('Error fetching evangelical teams:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { registerEvangelical, fetchAllEvangelicalTeams };
