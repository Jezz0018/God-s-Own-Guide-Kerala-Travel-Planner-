const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
const getDestinations = async (req, res) => {
  try {
    const { category, state, budget } = req.query;
    
    let where = {};
    if (category) where.category = category;
    if (state) where.state = state;
    if (budget) where.averageCost = { lte: parseFloat(budget) };

    const destinations = await prisma.destination.findMany({
      where,
      include: {
        _count: {
          select: { ratings: true }
        }
      }
    });
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single destination
// @route   GET /api/destinations/:id
// @access  Public
const getDestinationById = async (req, res) => {
  try {
    const destination = await prisma.destination.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        attractions: true,
        hotels: true,
        restaurants: true,
        ratings: {
          include: {
            user: {
              select: { name: true, profileImage: true }
            }
          }
        }
      }
    });

    if (destination) {
      res.json(destination);
    } else {
      res.status(404).json({ message: 'Destination not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDestinations,
  getDestinationById,
};
