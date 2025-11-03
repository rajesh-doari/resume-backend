const mongoose = require("mongoose");

const cvSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    layout: {
      type: Number,
      required: true,
      enum: [1, 2, 3],
      default: 1,
    },

    basicDetails: {
      image: { type: String },
      name: { type: String },
      email: { type: String },
      phone: { type: String },
      address: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
      intro: { type: String },
    },

    education: [
      {
        degree: String,
        institution: String,
        percentage: String,
        year: String,
      },
    ],

    experience: [
      {
        organization: String,
        location: String,
        position: String,
        ctc: String,
        joiningDate: String,
        leavingDate: String,
        technologies: String,
      },
    ],

    projects: [
      {
        title: String,
        teamSize: String,
        duration: String,
        technologies: String,
        description: String,
      },
    ],

    skills: [
      {
        skill: String,
        percentage: String,
      },
    ],

    socials: [
      {
        platform: String,
        link: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("CV", cvSchema);
