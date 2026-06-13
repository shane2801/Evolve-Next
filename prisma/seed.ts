import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  await db.booking.deleteMany();
  await db.bookingRule.deleteMany();
  await db.user.deleteMany();

  await db.user.createMany({
    data: [
      {
        email: "alice@accenture.com",
        name: "Alice Dubois",
        rfidTag: "RFID-EMP-0001",
        department: "Technology",
        jobTitle: "Software Engineer",
        employeeId: "EMP-0001",
        joinedAt: new Date("2021-03-15"),
        role: "user",
      },
      {
        email: "bob@accenture.com",
        name: "Bob Ramphul",
        rfidTag: "RFID-EMP-0002",
        department: "Technology",
        jobTitle: "Senior Engineer",
        employeeId: "EMP-0002",
        joinedAt: new Date("2018-07-01"),
        role: "user",
      },
      {
        email: "carol@accenture.com",
        name: "Carol Lim",
        rfidTag: "RFID-EMP-0003",
        department: "Strategy",
        jobTitle: "Managing Director",
        employeeId: "EMP-0003",
        joinedAt: new Date("2013-09-10"),
        role: "user",
      },
      {
        email: "dan@accenture.com",
        name: "Dan Naidoo",
        rfidTag: "RFID-EMP-0004",
        department: "Operations",
        jobTitle: "Consultant",
        employeeId: "EMP-0004",
        joinedAt: new Date("2023-01-20"),
        role: "user",
      },
      {
        email: "admin@accenture.com",
        name: "Priya Admin",
        rfidTag: "RFID-ADM-0001",
        department: "Workplace",
        jobTitle: "Workplace Manager",
        employeeId: "ADM-0001",
        joinedAt: new Date("2016-05-04"),
        role: "admin",
      },
    ],
  });

  await db.bookingRule.createMany({
    data: [
      { key: "daily_minutes_per_user", value: "60" },
      { key: "slot_duration_minutes", value: "60" },
      { key: "booking_window_days", value: "1" },
    ],
  });

  console.log("Seed done.");
}

main().finally(() => db.$disconnect());