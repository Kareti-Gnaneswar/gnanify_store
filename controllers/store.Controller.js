const Store = require("../models/store");
const Users = require('../models/user.models'); 
const Addres = require('../models/Addres');
const turf = require('@turf/turf');

exports.addStore = async (req, res) => {
  try {
    const { name, coordinates } = req.body;

    const store = await Store.create({
      name,
      location: {
        type: 'Point',
        coordinates, 
      },
    });

    res.status(201).json({ success: true, data: store });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.find();
    res.status(200).json({ success: true, data: stores });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.checkServiceability = async (req, res) => {
  try {
    const { userLat, userLng } = req.body;

    if (typeof userLat !== 'number' || typeof userLng !== 'number') {
      return res.status(400).json({ error: "Invalid or missing userLat or userLng" });
    }
    const MAX_RADIUS_KM = 0.00001;

    const userPoint = turf.point([userLng, userLat]);  

    const stores = await Store.find();

    const nearbyStores = [];

    for (const store of stores) {
      if (!store.location || !Array.isArray(store.location.coordinates)) continue;

      const storePoint = turf.point(store.location.coordinates); // store location as [lng, lat]

      const distance = turf.distance(userPoint, storePoint, { units: 'kilometers' });

      if (distance <= MAX_RADIUS_KM) {
        nearbyStores.push({
          storeId: store._id,
          storeName: store.name,
          distance: distance.toFixed(2),
        });
      }
    }

    if (nearbyStores.length > 0) {
      return res.json({ serviceable: true, stores: nearbyStores });
    }

    return res.json({ serviceable: false, message: "No stores available in your area." });

  } catch (err) {
    console.error("Error checking serviceability", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
