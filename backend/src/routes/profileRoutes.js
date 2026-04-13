const Profile = require("../models/Profile");
const express = require("express");
const router=express.Router();
// CREATE or UPDATE profile
exports.saveProfile = async (req, res) => {
  try {

    const { candidate } = req.body;

    let profile = await Profile.findOne({ candidate });

    if (profile) {
      // UPDATE
      profile = await Profile.findOneAndUpdate(
        { candidate },
        req.body,
        { new: true }
      );
    } else {
      // CREATE
      profile = new Profile(req.body);
      await profile.save();
    }

    res.json(profile);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// GET profile
exports.getProfile = async (req, res) => {
  try {

    const profile = await Profile.findOne({
      candidate: req.params.id
    });

    res.json(profile);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
module.exports=router;