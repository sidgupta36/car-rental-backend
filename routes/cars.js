const router = require('express').Router();
const Car = require('../models/Car');
const upload = require('../multerConfig'); // Import our Multer config
const { verifyToken } = require('./verifyToken');

// --- Add a New Car ---
// POST /api/cars/add
router.post('/add', verifyToken, upload.single('carImage'), async (req, res) => {
  // 'carImage' must match the name of the form field in the frontend
  
  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded.' });
  }

  try {
    const newCar = new Car({
      make: req.body.make,
      model: req.body.model,
      year: req.body.year,
      pricePerDay: req.body.pricePerDay,
      // We save the *path* to the file, not the file itself
      imageUrl: req.file.path 
    });

    const savedCar = await newCar.save();
    res.status(201).json(savedCar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add car.', error: err });
  }
});

// --- Get All Cars ---
// GET /api/cars/all
router.get('/all', async (req, res) => {
  try {
    const cars = await Car.find(); // Find all cars
    res.status(200).json(cars);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

// --- Get a Single Car ---
// GET /api/cars/:carId
router.get('/:carId', async (req, res) => {
  try {
    const car = await Car.findById(req.params.carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.status(200).json(car);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

module.exports = router;