import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db';
import { env } from '../config/env';
import User from '../models/user.model';
import Review from '../models/review.model';
import Complaint from '../models/complaint.model';
import MenuVote from '../models/menuVote.model';
import HygieneScore from '../models/hygieneScore.model';

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const;
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const CATEGORIES = ['Food Quality', 'Hygiene', 'Staff Behavior', 'Menu Issues', 'Timing'];
const DISHES: Record<string, string[]> = {
  breakfast: ['Idli Sambar', 'Poha', 'Aloo Paratha', 'Upma', 'Bread Omelette', 'Dosa', 'Puri Bhaji'],
  lunch: ['Dal Rice', 'Rajma Chawal', 'Chole Bhature', 'Paneer Butter Masala', 'Biryani', 'Kadhi Chawal', 'Mixed Veg'],
  dinner: ['Roti Sabzi', 'Fried Rice', 'Dal Tadka', 'Aloo Gobi', 'Pulao', 'Noodles', 'Egg Curry'],
};

const seed = async () => {
  try {
    await connectDB();
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Review.deleteMany({}),
      Complaint.deleteMany({}),
      MenuVote.deleteMany({}),
      HygieneScore.deleteMany({}),
    ]);

    // Create admin
    const admin = await User.create({
      name: 'Admin',
      email: env.ADMIN_EMAIL,
      password: env.ADMIN_PASSWORD,
      role: 'admin',
      isVerified: true,
      rollNumber: 'ADMIN001',
      hostelBlock: 'Block A',
    });

    // Create students
    const students = await User.insertMany(
      Array.from({ length: 10 }, (_, i) => ({
        name: `Student ${i + 1}`,
        email: `student${i + 1}@messmate.com`,
        password: bcrypt.hashSync('password123', 12),
        rollNumber: `CS${2024}${String(i + 1).padStart(3, '0')}`,
        hostelBlock: `Block ${String.fromCharCode(65 + (i % 6))}`,
        role: 'student',
        isVerified: true,
      }))
    );

    console.log(`✅ Created ${students.length} students + 1 admin`);

    // Create reviews for last 7 days
    const reviews = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date();
      date.setDate(date.getDate() - d);
      date.setHours(0, 0, 0, 0);

      for (const student of students.slice(0, 5)) {
        for (const meal of MEAL_TYPES) {
          reviews.push({
            studentId: student._id,
            mealType: meal,
            date,
            rating: Math.floor(Math.random() * 5) + 1,
            comment: `${meal} was ${['great', 'good', 'okay', 'average', 'decent'][Math.floor(Math.random() * 5)]} today.`,
          });
        }
      }
    }
    await Review.insertMany(reviews);
    console.log(`✅ Created ${reviews.length} reviews`);

    // Create complaints
    const complaints = await Complaint.insertMany(
      Array.from({ length: 8 }, (_, i) => ({
        studentId: students[i % students.length]._id,
        category: CATEGORIES[i % CATEGORIES.length],
        description: `This is a sample complaint about ${CATEGORIES[i % CATEGORIES.length].toLowerCase()}. The issue has been ongoing for a while and needs attention from the administration.`,
        status: ['pending', 'in_review', 'resolved'][i % 3],
        upvotes: students.slice(0, Math.floor(Math.random() * 5) + 1).map((s) => s._id),
      }))
    );
    console.log(`✅ Created ${complaints.length} complaints`);

    // Create menu items for current week
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const weekNum = Math.ceil((now.getTime() - start.getTime()) / 604800000);
    const currentWeek = `${now.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;

    const menuItems = [];
    for (const day of DAYS) {
      for (const meal of MEAL_TYPES) {
        const dishes = DISHES[meal];
        menuItems.push({
          week: currentWeek,
          day,
          mealType: meal,
          dishName: dishes[DAYS.indexOf(day) % dishes.length],
          upvotes: students.slice(0, Math.floor(Math.random() * 6)).map((s) => s._id),
          downvotes: students.slice(6, 6 + Math.floor(Math.random() * 3)).map((s) => s._id),
        });
      }
    }
    await MenuVote.insertMany(menuItems);
    console.log(`✅ Created ${menuItems.length} menu items`);

    // Create hygiene scores
    const hygieneScores = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date();
      date.setDate(date.getDate() - d);
      date.setHours(0, 0, 0, 0);
      for (const student of students.slice(0, 6)) {
        hygieneScores.push({
          studentId: student._id,
          score: Math.floor(Math.random() * 6) + 5,
          date,
        });
      }
    }
    await HygieneScore.insertMany(hygieneScores);
    console.log(`✅ Created ${hygieneScores.length} hygiene scores`);

    console.log('\n🎉 Seed completed successfully!');
    console.log(`\n📧 Admin login: ${env.ADMIN_EMAIL} / ${env.ADMIN_PASSWORD}`);
    console.log(`📧 Student login: student1@messmate.com / password123\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seed();
