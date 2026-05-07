const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Vote = require("./models/vote");
const Suggestion = require("./models/Suggestion");
const Activity = require("./models/activity");
const Poll = require("./models/Poll");
const Spin = require("./models/Spin");
const Notification = require("./models/Notification");
const Event = require("./models/Event");
const ActivityRecord = require("./models/ActivityRecord");
const Feedback = require("./models/Feedback");
const app = express();
const fs = require("fs");

const data = JSON.parse(
  fs.readFileSync(__dirname + "/activities.json", "utf-8")
);


// Insert into DB
const insertData = async () => {
 
  console.log("✅ Data inserted");
};

insertData();
app.use(cors());
app.use(express.json());

/* (GLOBAL VARIABLES) */
let activeCode = null;
let codeExpiry = null;
let activeActivity = null;

/* ================== DB CONNECT ================== */
mongoose.connect("mongodb://127.0.0.1:27017/picknplan")
  .then(async () => {
    console.log("MongoDB connected");

    const data = JSON.parse(fs.readFileSync("activities.json", "utf-8"));
   const count = await Activity.countDocuments();

if (count === 0) {
  await Activity.insertMany(data);
}
  })
/* ================== TEST ================== */
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

/* ================== AUTH ================== */

// student signup
app.post("/signup", async (req, res) => {
  const { name, roll, password } = req.body;

  const user = new User({ name, roll, password });
  await user.save();

  res.json({ message: "Signup successful ✅" });
});

// student login
app.post("/login", async (req, res) => {
  const { roll, password } = req.body;

  const user = await User.findOne({ roll });
  if (!user) return res.status(404).json({ message: "User not found ❌" });

  if (user.password !== password) {
    return res.status(400).json({ message: "Wrong password ❌" });
  }

   res.json({
    message: "Login successful ✅",
    name: user.name,
    roll: user.roll,
    points: user.points
  });
});

// admin signup
app.post("/admin-signup", async (req, res) => {
  const { name, roll, password } = req.body;

  const admin = new User({
    name,
    roll,
    password,
    role: "admin"
  });

  await admin.save();
  res.json({ message: "Admin signup successful ✅" });
});

// admin login
app.post("/admin-login", async (req, res) => {
  const { roll, password } = req.body;

  const admin = await User.findOne({ roll, role: "admin" });

  if (!admin) {
    return res.status(404).json({ message: "Admin not found ❌" });
  }

  if (admin.password !== password) {
    return res.status(400).json({ message: "Wrong password ❌" });
  }

  res.json({ message: "Login successful ✅" });
});

/* ================== USER ================== */

app.get("/user/:roll", async (req, res) => {
  const user = await User.findOne({ roll: req.params.roll });
  res.json(user);
});

/* ================== VOTING ================== */

app.post("/vote", async (req, res) => {
  const { roll, activity } = req.body;

  const existing = await Vote.findOne({ roll });
  if (existing) {
    return res.status(400).json({ message: "Already voted ❌" });
  }

  const vote = new Vote({ roll, activity });
  await vote.save();

  await User.findOneAndUpdate(
    { roll },
    { $inc: { points: 10 } }
  );

  res.json({ message: "Vote successful ✅" });
});

app.get("/hasVoted/:roll", async (req, res) => {
  const vote = await Vote.findOne({ roll: req.params.roll });
  res.json({ voted: !!vote });
});

/* ================== ACTIVITIES ================== */

// add activity (admin)
app.post("/add-activity", async (req, res) => {
  try {
    const { title, description, rules } = req.body;

    const newActivity = new Activity({
      title,
      description,
      rules: Array.isArray(rules) ? rules : [] // 🔥 safety
    });

    await newActivity.save();

    console.log("Saved:", newActivity); // 👈 DEBUG

    res.json({ message: "Activity added ✅" });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "Error ❌" });
  }
});

// ✅ GET ALL ACTIVITIES (MISSING API)
app.get("/activities", async (req, res) => {
  try {
    const activities = await Activity.find();
    res.json(activities);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching activities ❌" });
  }
});

/* ================== SUGGESTIONS ================== */

// student suggest
app.post("/suggest", async (req, res) => {
  const { title, description, rules, roll } = req.body;

  const suggestion = new Suggestion({
    title,
    description,
    rules,
    roll: String(roll),
    status: "Pending"
  });

  await suggestion.save();

  res.json({ message: "Suggestion sent ✅" });
});



// admin get all suggestions
app.get("/suggestions", async (req, res) => {
  const data = await Suggestion.find();
  res.json(data);
});

// student get own suggestions
app.get("/my-suggestions/:roll", async (req, res) => {
  const data = await Suggestion.find({ roll: req.params.roll });
  res.json(data);
});

// approve suggestion
app.put("/approve/:id", async (req, res) => {
  try {
    const suggestion = await Suggestion.findById(req.params.id);

    // ✅ check exists
    if (!suggestion) {
      return res.status(404).json({ message: "Suggestion not found ❌" });
    }

    // ✅ update status
    suggestion.status = "Approved";
    await suggestion.save();

    // ✅ update user points
    const user = await User.findOne({ roll: String(suggestion.roll) });

    if (user) {
      user.points += 15;
      await user.save();
    }

    // ✅ add to activities
    const newActivity = new Activity({
      title: suggestion.title,
      description: suggestion.description,
      rules: suggestion.rules || []
    });

    await newActivity.save();

    // 🔥 IMPORTANT FIX (string match)
    await Notification.create({
      roll: String(suggestion.roll),   // ⚡ force string
      message: "Your suggestion got accepted 🎉"
    });

    console.log("✅ Notification created for:", suggestion.roll);

    res.json({ message: "Approved ✅" });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
});

// reject suggestion
app.put("/reject/:id", async (req, res) => {
  const suggestion = await Suggestion.findById(req.params.id);

  suggestion.status = "Rejected";
  await suggestion.save();

  // 🔔 notification
  await Notification.create({
    roll: suggestion.roll,
    message: "Your suggestion was rejected ❌"
  });

  res.json({ message: "Rejected ❌" });
});
/* ================== POLL ================== */

// create poll
app.post("/create-poll", async (req, res) => {
  try {
    const { question, options } = req.body;

    // ✅ RESET voting for all users (IMPORTANT)
    await User.updateMany({}, { votedPollId: null });

    const formattedOptions = options.map(opt => ({
      text: opt,
      votes: 0
    }));

    const poll = new Poll({
      question,
      options: formattedOptions
    });

    await poll.save();

    res.json({ message: "Poll created ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error creating poll ❌" });
  }
});

// get poll
app.get("/poll", async (req, res) => {
  const poll = await Poll.findOne().sort({ _id: -1 }); // latest poll
  res.json(poll);
});

// vote in poll
app.post("/vote-poll", async (req, res) => {
  const { roll, optionIndex } = req.body;

  const poll = await Poll.findOne();

  // ❌ already voted check
  if (poll.voters.includes(roll)) {
    return res.status(400).json({ message: "You already voted in this poll ❌" });
  }

  // ✅ add vote
  poll.options[optionIndex].votes += 1;

  // ✅ store user
  poll.voters.push(roll);

  await poll.save();

  res.json({ message: "Vote counted ✅", votedOption: optionIndex });
});

/* ================== LEADERBOARD ================== */

app.get("/leaderboard", async (req, res) => {
  const users = await User.find({
    role: { $ne: "admin" },      // 🚫 remove admin
    roll: { $ne: null, $ne: "" } // 🚫 remove empty users
  }).sort({ points: -1 });

  res.json(users);
});

/* ================== SPINWHEEL ================== */

app.post("/create-spin", async (req, res) => {
  const { options } = req.body;

  const newSpin = new Spin({ options });
  await newSpin.save();

  res.json({ message: "Spin Wheel created ✅" });
});

app.get("/spin", async (req, res) => {
  const spin = await Spin.findOne().sort({ _id: -1 });
  res.json(spin);
});

/* ================== NOTIFICATION ================== */

app.get("/notifications/:roll", async (req, res) => {
  const data = await Notification.find({ roll: req.params.roll }).sort({ createdAt: -1 });
  res.json(data);
});

/* ================== Attendance ================== */

/* ================== Attendance ================== */

const Attendance = require("./models/Attendance");

// 🔹 START ATTENDANCE (ADMIN)
app.post("/start-attendance", async (req, res) => {
  try {
    const { activityId } = req.body;

    // ❌ prevent multiple sessions
    if (activeActivity) {
      return res.json({ message: "Attendance already running ❌" });
    }

    activeCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    activeActivity = activityId;
    codeExpiry = Date.now() + 10 * 60 * 1000;

    // ⏱ AUTO SAVE AFTER EXPIRY
    setTimeout(async () => {
      try {
        const attendance = await Attendance.find({
          activityId,
          code: activeCode // ✅ IMPORTANT FIX
        });

        const event = await Event.findById(activityId);

        if (!event) {
          console.log("❌ Event not found");
          return;
        }

        await ActivityRecord.create({
          activityId,
          title: event.title,
          description: event.summary,
          participants: attendance.length,
          winners: [],
          date: event.date
        });

        console.log("✅ Activity auto-record saved");

        // 🔥 RESET SESSION
        activeActivity = null;
        activeCode = null;

      } catch (err) {
        console.log(err);
      }
    }, 2 * 60 * 1000);

    res.json({
      message: "Attendance started ✅",
      code: activeCode
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error ❌" });
  }
});


// 🔹 MARK ATTENDANCE (STUDENT)
app.post("/mark-attendance", async (req, res) => {
  try {
    const { code, roll, name } = req.body;

  if (code !== activeCode) {
  return res.json({ message: "Invalid code ❌" });
}

    // ❌ prevent duplicate
    const already = await Attendance.findOne({
      roll,
      activityId: activeActivity,
      code: activeCode
    });

    if (already) {
      return res.json({ message: "Already marked ❌" });
    }

    await Attendance.create({
      roll,
      name: name, 
      activityId: activeActivity,
      code: activeCode // ✅ IMPORTANT
    });

    res.json({ message: "Attendance marked ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error ❌" });
  }
});

app.post("/add-event", async (req, res) => {
  try {
    const { title, date, time, summary } = req.body;

    const newEvent = new Event({
      title,
      date,
      time,
      summary,
      participants: []
    });

    await newEvent.save(); // ✅ STEP 1: save event

    // ✅ STEP 2: ADD HERE 👇
    const users = await User.find({ role: { $ne: "admin" } });

    // ✅ STEP 3: LOOP + CREATE NOTIFICATION
    for (let user of users) {
      await Notification.create({
        roll: user.roll,
        message: `New event added: ${title} 📅`
      });
    }

    res.json({
  message: "Event added + notification sent ✅",
  eventId: newEvent.id   // 👈 ADD THIS
});

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error ❌" });
  }
});

app.post("/register-event", async (req, res) => {
  const { roll, eventId } = req.body;

  const event = await Event.findById(eventId);

  if (event.participants.includes(roll)) {
    return res.json({ message: "Already registered ✅" });
  }

  event.participants.push(roll);
  await event.save();

  res.json({ message: "Registered 🎉" });
});


// 🔹 GET ATTENDANCE
app.get("/attendance", async (req, res) => {
  const data = await Attendance.find().sort({ timestamp: -1 });
  res.json(data);
});


// ✅ STEP 1: ADD HERE 👇 (TEAM STORAGE)
let latestTeams = [];


// ✅ STEP 2: CREATE TEAMS API
app.get("/create-teams/:activityId/:teamSize", async (req, res) => {
  const { activityId, teamSize } = req.params;

  const students = await Attendance.find({ activityId });

  const shuffled = students.sort(() => 0.5 - Math.random());

  let teams = [];
  for (let i = 0; i < shuffled.length; i += Number(teamSize)) {
    teams.push(shuffled.slice(i, i + Number(teamSize)));
  }

  latestTeams = teams; // 🔥 IMPORTANT

  res.json(teams);
});


// ✅ STEP 3: FIND MY TEAM API
app.get("/my-team/:roll", (req, res) => {
  const { roll } = req.params;

  for (let team of latestTeams) {
    const found = team.find(member => member.roll === roll);

    if (found) {
      return res.json(team);
    }
  }

  res.json([]);
});

app.get("/events", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// ✅ GET ALL ACTIVITY RECORDS
app.get("/activity-records", async (req, res) => {
  try {
    const records = await ActivityRecord.find().sort({ _id: -1 });
    res.json(records);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching records ❌" });
  }
});

app.post("/save-record", async (req, res) => {
  try {
    const { activityId, winners } = req.body;

    console.log("REQ BODY:", req.body);

    if (!activityId) {
      return res.status(400).json({ message: "Missing activityId ❌" });
    }

    // ✅ GET EVENT
    const event = await Event.findById(activityId);

    if (!event) {
      return res.status(404).json({ message: "Event not found ❌" });
    }

    // ✅ GET PRESENT STUDENTS
    const attendance = await Attendance.find({ activityId });

    // ✅ CREATE RECORD
    const record = new ActivityRecord({
      activityId,
      title: event.title || "No title",
      description: event.summary || "No description",
      participants: attendance.length || 0,
      winners: winners || [],
      date: event.date || new Date().toISOString().split("T")[0]
    });

    await record.save();

    res.json({ message: "Record saved ✅" });

  } catch (err) {
    console.log("SERVER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

app.get("/present-students/:activityId", async (req, res) => {
  try {
    const students = await Attendance.find({
      activityId: req.params.activityId
    });

    res.json(students);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching students ❌" });
  }
});


app.post("/submit-feedback", async (req, res) => {
  try {
    const { roll, activityId, rating, comment } = req.body;

    console.log("DATA RECEIVED:", req.body);

    // ✅ validation first
    if (!roll || !activityId || !rating) {
      return res.status(400).json({ message: "Missing data ❌" });
    }

    if (!mongoose.Types.ObjectId.isValid(activityId)) {
      return res.status(400).json({ message: "Invalid activityId ❌" });
    }

    // ✅ check duplicate FIRST
    const existing = await Feedback.findOne({ roll, activityId });
    if (existing) {
      return res.json({ message: "Already submitted ❌" });
    }

    // ✅ save feedback
    const newFeedback = await Feedback.create({
      roll,
      activityId,
      rating,
      comment
    });

    console.log("SAVED:", newFeedback);

    // ⭐ ADD POINTS ONLY AFTER SUCCESS
    const user = await User.findOne({ roll });

    if (user) {
      user.points += 5;
      await user.save();
    }

    res.json({ message: "Feedback submitted ✅" });

  } catch (err) {
    console.log("🔥 REAL ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});
// 📌 Admin - all feedback
app.get("/all-feedback", async (req, res) => {
  try {
    const data = await Feedback.find()
      .populate("activityId");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error ❌" });
  }
});

app.get("/my-feedback/:roll", async (req, res) => {
  try {
    const data = await Feedback.find({
      roll: req.params.roll
    }).populate("activityId");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error ❌" });
  }
});

app.post("/google-login", async (req, res) => {
  try {
    const { name, email } = req.body;

    console.log("BODY:", req.body);

    let user = await User.findOne({ email });

    // ✅ If user NOT exist → create
    if (!user) {
      user = new User({
        name,
        email,
        provider: "google"
      });

      await user.save();
    }

    // ✅ Send success
    res.json({
      message: "Google login success",
      user
    });

  } catch (err) {
    console.log("SERVER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/user-by-email/:email", async (req, res) => {
  try {
    const { email } = req.params;
    console.log("EMAIL RECEIVED:", email);

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    res.json(user);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
});

/* ================== SERVER ================== */

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});