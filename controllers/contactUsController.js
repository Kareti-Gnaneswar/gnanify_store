const ContactUs = require("../models/ContactUs");

const createContact = async (req, res) => {
  try {
    const contact = new ContactUs(req.body);
    await contact.save();
    res.status(201).json({ message: 'Contact created', contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getAllContact = async (req, res) => {
  try {
    const contact = await ContactUs.find();
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
    createContact,
    getAllContact
}