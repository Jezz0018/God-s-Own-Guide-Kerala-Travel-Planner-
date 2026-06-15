const PDFDocument = require('pdfkit');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const generateItinerary = async (req, res) => {
  const { destinationId, duration } = req.body;
  const userId = req.user.id;

  try {
    const destination = await prisma.destination.findUnique({
      where: { id: parseInt(destinationId) },
      include: { attractions: true, hotels: true }
    });

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    // Logic to generate day-wise schedule (simplified)
    const attractions = destination.attractions;
    const itineraryData = [];
    for (let i = 1; i <= duration; i++) {
      const dayAttractions = attractions.slice((i - 1) * 2, i * 2);
      itineraryData.push({
        day: i,
        activities: dayAttractions.map(a => ({
          name: a.name,
          time: a.openingTime,
          description: a.description
        }))
      });
    }

    // Save trip to database
    const trip = await prisma.trip.create({
      data: {
        userId,
        destinationId: parseInt(destinationId),
        durationDays: parseInt(duration),
        estimatedBudget: destination.averageCost * duration
      }
    });

    res.json({ trip, itinerary: itineraryData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error generating itinerary' });
  }
};

const downloadPDF = async (req, res) => {
  const { tripId } = req.params;

  try {
    const trip = await prisma.trip.findUnique({
      where: { id: parseInt(tripId) },
      include: { destination: { include: { attractions: true } } }
    });

    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    const doc = new PDFDocument();
    let filename = `itinerary-${tripId}.pdf`;
    
    res.setHeader('Content-disposition', 'attachment; filename="' + filename + '"');
    res.setHeader('Content-type', 'application/pdf');

    doc.fontSize(25).text(`Trip Itinerary: ${trip.destination.name}`, { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(`Duration: ${trip.durationDays} Days`);
    doc.text(`Estimated Budget: ₹${trip.estimatedBudget}`);
    doc.moveDown();

    doc.fontSize(20).text('Day-wise Schedule');
    doc.moveDown();

    for (let i = 1; i <= trip.durationDays; i++) {
        doc.fontSize(16).text(`Day ${i}`);
        const dayAttractions = trip.destination.attractions.slice((i - 1) * 2, i * 2);
        dayAttractions.forEach(a => {
            doc.fontSize(12).text(`- ${a.name} (${a.openingTime})`);
            doc.fontSize(10).text(`  ${a.description}`);
        });
        doc.moveDown();
    }

    doc.pipe(res);
    doc.end();

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error generating PDF' });
  }
};

module.exports = { generateItinerary, downloadPDF };
