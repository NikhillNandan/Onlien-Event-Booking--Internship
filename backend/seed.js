const { sequelize } = require('./config/db');
const Event = require('./models/Event');

const seedEvents = async () => {
  try {
    await sequelize.sync();

    const eventsCount = await Event.count();
    if (eventsCount === 0) {
      await Event.bulkCreate([
        {
          title: 'Full-Stack Web Development Workshop',
          description: 'A hands-on intensive workshop for multi-platform web application development.',
          category: 'Workshops',
          date: '2026-05-15',
          price: 99.00,
          capacity: 50,
          booked: 45
        },
        {
          title: 'AI Future: Professional Webinar',
          description: 'Interactive session with AI experts discussing real-world applications and professional workflows.',
          category: 'Webinars',
          date: '2026-06-20',
          price: 0.00,
          capacity: 1000,
          booked: 850
        },
        {
          title: 'International Cultural Dance Expo',
          description: 'A grand celebration showcasing traditional cultural activities from diverse backgrounds.',
          category: 'Cultural Activities',
          date: '2026-07-10',
          price: 45.50,
          capacity: 300,
          booked: 120
        },
        {
          title: 'Advanced React Architecture Workshop',
          description: 'Deep dive into clean code and modular structure in modern React applications.',
          category: 'Workshops',
          date: '2026-08-05',
          price: 150.00,
          capacity: 40,
          booked: 38
        },
        {
          title: 'Digital Marketing Excellence Webinar',
          description: 'Master the art of client communication and digital presence in the modern IT era.',
          category: 'Webinars',
          date: '2026-04-22',
          price: 25.00,
          capacity: 500,
          booked: 10
        }
      ]);
      console.log('✅ Sample events seeded successfully!');
    } else {
      console.log('ℹ️ Events already exist in the database.');
    }
  } catch (error) {
    console.error('❌ Error seeding events:', error);
  } finally {
    process.exit();
  }
};

seedEvents();
